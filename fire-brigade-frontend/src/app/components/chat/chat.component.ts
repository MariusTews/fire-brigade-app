import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AppComponent } from 'src/app/app.component';
import PostMessageDto from 'src/dto/PostMessageDto';
import { environment } from 'src/environments/environment';
import Message from 'src/model/message';
import { ChatService } from 'src/util/chat.service';
import ChatListItem from 'src/util/chatListItem';
import Constants from 'src/util/constants';
import { Buffer } from 'buffer';

/**
 * @author Marius Tews
 * This component provides the ability to chat with other users.
 * It contains a chat window, which displays messages of the selected chat. By using
 * an input field a message can be written and then sent using the send button.
 * It also contains a list of chats, from which the current chat can be selected.
 */

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css'],
})
/**
 * @module components/chat/ChatComponent
 */
export class ChatComponent implements OnInit {
  listEntries: ChatListItem[] = [];
  displayedColumns: string[] = ['pad', 'chat', 'icon'];
  selectedChatId: string = '';
  messages: Message[] = [];
  listSize: number = 1;

  formGroup = new FormGroup({
    message: new FormControl('', [Validators.required, Validators.maxLength(1000)]), // backend allows max. 1000 characters
  });

  /**
   * @param appComponent Instance of the AppComponent to get access to global functions.
   * @param http Http client used to send requests to the backend.
   * @param chatService Service which is used to establish a websocket connection to the backend for synchronized chatting.
   * @param route The current route, which is used to gain access to the chat id route parameter (to directly select a certain chat).
   */
  constructor(
    private appComponent: AppComponent,
    private http: HttpClient,
    private chatService: ChatService,
    private route: ActivatedRoute
  ) {}

  /**
   * This function is called whenever the chat component is loaded. It ensures,
   * that the user is logged in and member of a fire brigade. Otherwise the chat function
   * can not be used. Furthermore, it initializes everything that is necessary for the chat
   * to work.
   * @returns If the user is not logged in, the app component will route to the home component (login page). If the user is logged in but not member of a fire brigade, it will route to the "Search Fire Brigade" page.
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }

    // add a dummy item to be able to get the list item height in computeListSize()
    this.listEntries = [new ChatListItem()];

    /**
     * This listener listens on orientation change of the device. It ensures that
     * the content of the chat list is displayed without overlapping and that
     * the list is filled up with a number of empty items, so that all the space is
     * used, but no more (the list should not be scrollable if there are less real items).
     * */
    screen.orientation.addEventListener('change', (event) => {
      setTimeout(() => {
        this.fillList(this.removeEmptyItems(this.listEntries));
        this.setColumns();
      });
    });

    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.selectedChatId = params['id'];
      }
    });

    this.setColumns();

    this.getChats();

    // websocket connection does not work with the deployed backend on cyclic, therefore only use it if in local environment
    if (environment.baseurl.includes('localhost')) {
      this.chatService.receiveChat().subscribe((message: any) => {
        this.addMessage(message);
      });
    } else {
      this.chatService.disconnect();
    }
  }

  /**
   * Sets the displayed columns for the chat list.
   * If the screen size is too small (but still big enough for the layout
   * not to change), the padding column will be removed.
   */
  setColumns() {
    if (window.innerWidth <= 800) {
      this.displayedColumns = ['pad', 'chat', 'icon'];
    } else if (window.innerWidth <= 1000) {
      this.displayedColumns = ['chat', 'icon'];
    } else {
      this.displayedColumns = ['pad', 'chat', 'icon'];
    }
  }

  /**
   * Gets all the chats from the backend, in which the user is a member.
   * This will be the fire brigade chat and all the private chats. If the user is
   * a fire brigade leader (Wehrleiter/in), then the district chat will also be returned.
   */
  getChats() {
    this.http
      .get<ChatListItem[]>(
        environment.baseurl + 'chat/' + this.appComponent.getFireBrigadeId() + '/' + this.appComponent.getUserId()
      )
      .subscribe({
        next: (answer) => this.fillList(answer),
        error: (error) => console.log('Error in get chats', `${JSON.stringify(error, null, 3)}`),
      });
  }

  /**
   * Fills the chat list with all the given chat list items. If there are less items
   * than would fit in the given space, the remaining space will be filled with empty
   * items. If a chat should currently be selected (either because a chat id is given as
   * route parameter, or a chat was selected before the screen orientation was changed,
   * which will trigger this function too), it will be selected/reselected. Otherwise
   * the first chat in the list will be selected.
   */
  fillList(chats: ChatListItem[]) {
    const list: ChatListItem[] = [];
    for (let chat of chats) {
      list.push(chat);
    }
    this.computeListSize();
    const size: number = list.length;
    if (size < this.listSize) {
      for (let i = 0; i < this.listSize - size; i++) {
        list.push(new ChatListItem());
      }
    }
    this.listEntries = list;
    setTimeout(() => {
      if (this.selectedChatId != '') {
        if (this.messages.length === 0) {
          for (let chat of chats) {
            if (chat.chatId === this.selectedChatId) {
              this.selectChat(this.selectedChatId, chat.messages);
              break;
            }
          }
        }
      } else {
        this.selectChat(this.listEntries[0].chatId, this.listEntries[0].messages);
      }
    });
  }

  /**
   * Computes the amount of items (listSize) that can fit inside the given space
   * for the chat list.
   */
  computeListSize() {
    const height: number = Math.floor(document.querySelector('#list')?.clientHeight!);
    const headerHeight: number = Math.floor(document.querySelector('#list-header')?.clientHeight!);
    const itemHeight: number = Math.floor(document.getElementsByClassName('list-item').item(0)?.clientHeight!);
    this.listSize = Math.floor((height - headerHeight) / itemHeight);
  }

  /**
   * Selects the chat which is identified by the given id. Loads the messages
   * into the chat box.
   * @param id The id of the chat to be selected.
   * @param messages The messages corresponding to the selected chat.
   */
  selectChat(id: string, messages: Message[]) {
    if (id != undefined) {
      this.selectedChatId = id;
      this.messages = this.addDaySeparators(messages);
      this.scrollDown();
      this.colorIcon(id);
      setTimeout(() => {
        this.addProfilePictures();
      });
    }
  }

  /**
   * Colors the icon of the selected chat in the chat list.
   * @param chatId Id of the chat which is selected.
   */
  colorIcon(chatId: string) {
    for (let chat of this.listEntries) {
      if (chat.chatId) {
        const icon = document.getElementById('icon-' + chat.chatId)!;
        if (chat.chatId === chatId) {
          icon.style.color = getComputedStyle(document.body).getPropertyValue('--primary-color');
        } else {
          icon.style.color = 'black';
        }
      }
    }
  }

  /**
   * Sends the message given in the input field to the backend. First does a post request, to store the message
   * in the database. Then, by using the chat service, the message is sent over the websocket connection to
   * notify other clients which are listening. Finally, as a own message is not sent back by the websocket,
   * the message needs to be added in the chat box using the [addMessage]{@link ChatComponent#addMessage} method.
   */
  sendMessage() {
    const dto: PostMessageDto = {
      chatId: this.selectedChatId,
      message: this.formGroup.controls.message.value!,
      sender: this.appComponent.getUserId(),
    };
    this.http.post<any>(environment.baseurl + 'chat/' + this.selectedChatId + '/message', dto).subscribe({
      next: (answer) => {
        this.formGroup.controls.message.setValue('');
        this.chatService.sendChat(answer);
        this.addMessage(answer);
      },
      error: (error) => console.log('Error in post message', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Checks whether the given user id of the sender is the same as the own user id,
   * which is stored in the cookies and can be accessed from the app component. Is used
   * to determine whether a message should be displayed as own message or message from
   * another user.
   * @param sender User id of the sender of the message.
   * @returns True if the sender id is the same as the own user id, otherwise False.
   */
  isOwnMessage(sender: string): boolean {
    return sender === this.appComponent.getUserId();
  }

  /**
   * Checks if the message identified by the given message id is a separator.
   * The messages array contains separators, which are message objects, but
   * are interpreted as separators between message blocks of different dates
   * on which they were sent. They are added by the
   * [addDaySeparators]{@link ChatComponent#addDaySeparators} method.
   * @param messageId Id of the message, which should be checked.
   * @returns True if the message is a separator (message id is an empty string), otherwise False.
   */
  isSeparator(messageId: string): boolean {
    return messageId === '';
  }

  /**
   * Takes a name string which is separated by a semicolon and replaces the semicolon with a space. Used
   * to transform the name strings obtained from the backend into a normal readible layout.
   * @param nameString A string which contains the first and last name of a user separated by a semicolon.
   * @returns The given string, but the semicolon is replaced with a space.
   * @example
   * getName('Max;Mustermann');
   */
  getName(nameString: string): string {
    return nameString.replace(';', ' ');
  }

  /**
   * Scrolls the chat box to the bottom. Used to scroll down the chat whenever a new message is received.
   */
  scrollDown() {
    setTimeout(() => {
      const chatWrapper = document.getElementById('chat-wrapper')!;
      chatWrapper.scrollTop = chatWrapper.scrollHeight - chatWrapper.clientHeight;
    }, 0);
  }

  /**
   * Adds a given message to the chat it belongs to.
   * @param message Message that should be added.
   */
  addMessage(message: any) {
    let foundChat: boolean = false;
    for (let chat of this.listEntries) {
      if (chat.chatId === message.chat.chatId) {
        chat.messages = this.addDaySeparators(chat.messages.concat(message));
        this.messages = chat.messages;
        if (chat.chatId === this.selectedChatId) {
          this.scrollDown();
          setTimeout(() => {
            this.addProfilePictures();
          });
        }
        foundChat = true;
        break;
      }
    }

    // If the chat does not exist yet, it needs to be added.
    // Fire brigade chats have no users field and district chats have users=[],
    // but anyway only private chats might need to be added if not found.
    if (!foundChat && message.chat.users) {
      if (message.chat.users.includes(this.appComponent.getUserId())) {
        const newChatListItem: ChatListItem = {
          chatId: message.chat.chatId,
          name: this.getName(message.sender.name),
          messages: [message],
        };
        this.listEntries.push(newChatListItem);
        this.fillList(this.removeEmptyItems(this.listEntries));
      }
    }
  }

  /**
   * Removes all empty items from a given list of chat list items. Empty items are added
   * to fill up remaining space of the list, when there are less real items.
   * The empty items need to be removed if the list needs to be reloaded, e.g. when
   * the screen orientation is changed.
   * @param list List of chat list items, from which all empty items should be removed.
   * @returns The given list, but all empty items are removed.
   */
  removeEmptyItems(list: ChatListItem[]): ChatListItem[] {
    return list.filter((item) => {
      return item.chatId ? true : false;
    });
  }

  /**
   * Calls the routeTo function of the app component to route to the given route.
   * @param route Route to which the user will be redirected.
   * @example
   * routeTo('overview');
   */
  routeTo(route: string) {
    this.appComponent.routeTo(route);
  }

  /**
   * Transforms a date string as it is stored in the backend into a readible
   * time string in the 'HH:MM' format.
   * @param createdAt Date string to be transformed.
   * @returns A time string in the 'HH:MM' format.
   */
  getTime(createdAt: string): string {
    const date = new Date(createdAt);
    const hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours();
    const minutes = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes();
    return hours + ':' + minutes;
  }

  /**
   * Adds day separators between message blocks which were sent on different dates.
   * They are treated as message objects with the message id being an empty string.
   * @param messages The message array in which day separators should be added.
   * @returns The same array, but with day separators inserted.
   */
  addDaySeparators(messages: Message[]): Message[] {
    // remove separators, if there are any
    messages = messages.filter((message) => {
      if (message.messageId === '') {
        return false;
      } else {
        return true;
      }
    });

    const currentDate: string = this.appComponent.getCurrentDate();
    let i = 0;
    while (i < messages.length - 1) {
      const date = new Date(messages[i].createdAt);
      const year = date.getFullYear();
      const month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1;
      const day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate();
      const messageDate = year + '-' + month + '-' + day;

      if (i === 0) {
        // add a separator at the beginning (day on which the first message was sent)
        const separator: Message = {
          messageId: '',
          createdAt: '',
          content: this.getSeparatorName(messageDate, currentDate),
        };
        messages = [separator].concat(messages);
        i++;
      } else {
        const date = new Date(messages[i + 1].createdAt);
        const year = date.getFullYear();
        const month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1;
        const day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate();
        const nextMessageDate = year + '-' + month + '-' + day;

        if (messageDate < nextMessageDate) {
          // add a separator between two messages where the first one was sent on a different (earlier) day than the second one
          const separator: Message = {
            messageId: '',
            createdAt: '',
            content: this.getSeparatorName(nextMessageDate, currentDate),
          };
          messages = messages
            .slice(0, i + 1)
            .concat(separator)
            .concat(messages.slice(i + 1));
          i++;
        }
        i++;
      }
    }

    // border case, as the while loop is not entered if there is only one message in the messages array
    if (messages.length === 1) {
      const date = new Date(messages[0].createdAt);
      const year = date.getFullYear();
      const month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1;
      const day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate();
      const messageDate = year + '-' + month + '-' + day;
      // add a separator at the beginning (day on which the first message was sent)
      const separator: Message = {
        messageId: '',
        createdAt: '',
        content: this.getSeparatorName(messageDate, currentDate),
      };
      messages = [separator].concat(messages);
    }

    return messages;
  }

  /**
   * Gets the name of a separator based on the date on which the current message was sent.
   * @param messageDate Date on which the message, before which the separator should be added, was sent.
   * @param currentDate The current date of today.
   * @returns Either today ('Heute'), or the messageDate transformed from YYYY-MM-DD to DD.MM.YYYY.
   */
  getSeparatorName(messageDate: string, currentDate: string): string {
    if (messageDate === currentDate) {
      return Constants.TODAY_STRING;
    } else {
      let parts = messageDate.split('-');
      return parts[2] + '.' + parts[1] + '.' + parts[0];
    }
  }

  /**
   * Adds profile pictures on all the messages sent by other users which have a profile picture.
   */
  addProfilePictures() {
    for (let message of this.messages) {
      if (!this.isSeparator(message.messageId)) {
        if (!this.isOwnMessage(message.sender!.userId) && message.sender!.profilePicture !== null) {
          const buffer = Buffer.from(message.sender!.profilePicture);
          const blob = new Blob([buffer], {
            type: 'image',
          });
          let url = URL.createObjectURL(blob);
          let img = document.getElementById('message-' + message.messageId) as HTMLImageElement;
          img.src = url;
        }
      }
    }
  }
}
