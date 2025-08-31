'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">fire-brigade-backend documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/BlackBoardModule.html" data-type="entity-link" >BlackBoardModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-BlackBoardModule-c05991bb7594f3ace2d089a6fb4d1c0cc5f5a26d75e8e485a5d3e4ff81185cfa8b6bfe229319b3386b7a8347c45347f00431c19b12d2169f4a0ba4baaa4f724b"' : 'data-bs-target="#xs-controllers-links-module-BlackBoardModule-c05991bb7594f3ace2d089a6fb4d1c0cc5f5a26d75e8e485a5d3e4ff81185cfa8b6bfe229319b3386b7a8347c45347f00431c19b12d2169f4a0ba4baaa4f724b"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-BlackBoardModule-c05991bb7594f3ace2d089a6fb4d1c0cc5f5a26d75e8e485a5d3e4ff81185cfa8b6bfe229319b3386b7a8347c45347f00431c19b12d2169f4a0ba4baaa4f724b"' :
                                            'id="xs-controllers-links-module-BlackBoardModule-c05991bb7594f3ace2d089a6fb4d1c0cc5f5a26d75e8e485a5d3e4ff81185cfa8b6bfe229319b3386b7a8347c45347f00431c19b12d2169f4a0ba4baaa4f724b"' }>
                                            <li class="link">
                                                <a href="controllers/BlackBoardController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BlackBoardController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-BlackBoardModule-c05991bb7594f3ace2d089a6fb4d1c0cc5f5a26d75e8e485a5d3e4ff81185cfa8b6bfe229319b3386b7a8347c45347f00431c19b12d2169f4a0ba4baaa4f724b"' : 'data-bs-target="#xs-injectables-links-module-BlackBoardModule-c05991bb7594f3ace2d089a6fb4d1c0cc5f5a26d75e8e485a5d3e4ff81185cfa8b6bfe229319b3386b7a8347c45347f00431c19b12d2169f4a0ba4baaa4f724b"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-BlackBoardModule-c05991bb7594f3ace2d089a6fb4d1c0cc5f5a26d75e8e485a5d3e4ff81185cfa8b6bfe229319b3386b7a8347c45347f00431c19b12d2169f4a0ba4baaa4f724b"' :
                                        'id="xs-injectables-links-module-BlackBoardModule-c05991bb7594f3ace2d089a6fb4d1c0cc5f5a26d75e8e485a5d3e4ff81185cfa8b6bfe229319b3386b7a8347c45347f00431c19b12d2169f4a0ba4baaa4f724b"' }>
                                        <li class="link">
                                            <a href="injectables/BlackBoardService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BlackBoardService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/CalendarModule.html" data-type="entity-link" >CalendarModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-CalendarModule-3a613d1b379cacab8903fb77d5bd3fd95200259f1e9e6551a285df7e45b0a042155a78f08b8016860c02bd037be16342072503aaaf017cdcfde40c31fb8a5ad5"' : 'data-bs-target="#xs-controllers-links-module-CalendarModule-3a613d1b379cacab8903fb77d5bd3fd95200259f1e9e6551a285df7e45b0a042155a78f08b8016860c02bd037be16342072503aaaf017cdcfde40c31fb8a5ad5"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-CalendarModule-3a613d1b379cacab8903fb77d5bd3fd95200259f1e9e6551a285df7e45b0a042155a78f08b8016860c02bd037be16342072503aaaf017cdcfde40c31fb8a5ad5"' :
                                            'id="xs-controllers-links-module-CalendarModule-3a613d1b379cacab8903fb77d5bd3fd95200259f1e9e6551a285df7e45b0a042155a78f08b8016860c02bd037be16342072503aaaf017cdcfde40c31fb8a5ad5"' }>
                                            <li class="link">
                                                <a href="controllers/CalendarController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CalendarController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-CalendarModule-3a613d1b379cacab8903fb77d5bd3fd95200259f1e9e6551a285df7e45b0a042155a78f08b8016860c02bd037be16342072503aaaf017cdcfde40c31fb8a5ad5"' : 'data-bs-target="#xs-injectables-links-module-CalendarModule-3a613d1b379cacab8903fb77d5bd3fd95200259f1e9e6551a285df7e45b0a042155a78f08b8016860c02bd037be16342072503aaaf017cdcfde40c31fb8a5ad5"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-CalendarModule-3a613d1b379cacab8903fb77d5bd3fd95200259f1e9e6551a285df7e45b0a042155a78f08b8016860c02bd037be16342072503aaaf017cdcfde40c31fb8a5ad5"' :
                                        'id="xs-injectables-links-module-CalendarModule-3a613d1b379cacab8903fb77d5bd3fd95200259f1e9e6551a285df7e45b0a042155a78f08b8016860c02bd037be16342072503aaaf017cdcfde40c31fb8a5ad5"' }>
                                        <li class="link">
                                            <a href="injectables/CalendarService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CalendarService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/ChatModule.html" data-type="entity-link" >ChatModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-ChatModule-abe4353f5f1d562d3b521cd77b5d18056f752a56c5d25480946496e6f670aff1910f9a2e7543a5522adb6e4fc7e38af829f3213b566e18cb28a8280deddcc045"' : 'data-bs-target="#xs-controllers-links-module-ChatModule-abe4353f5f1d562d3b521cd77b5d18056f752a56c5d25480946496e6f670aff1910f9a2e7543a5522adb6e4fc7e38af829f3213b566e18cb28a8280deddcc045"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-ChatModule-abe4353f5f1d562d3b521cd77b5d18056f752a56c5d25480946496e6f670aff1910f9a2e7543a5522adb6e4fc7e38af829f3213b566e18cb28a8280deddcc045"' :
                                            'id="xs-controllers-links-module-ChatModule-abe4353f5f1d562d3b521cd77b5d18056f752a56c5d25480946496e6f670aff1910f9a2e7543a5522adb6e4fc7e38af829f3213b566e18cb28a8280deddcc045"' }>
                                            <li class="link">
                                                <a href="controllers/ChatController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ChatController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-ChatModule-abe4353f5f1d562d3b521cd77b5d18056f752a56c5d25480946496e6f670aff1910f9a2e7543a5522adb6e4fc7e38af829f3213b566e18cb28a8280deddcc045"' : 'data-bs-target="#xs-injectables-links-module-ChatModule-abe4353f5f1d562d3b521cd77b5d18056f752a56c5d25480946496e6f670aff1910f9a2e7543a5522adb6e4fc7e38af829f3213b566e18cb28a8280deddcc045"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-ChatModule-abe4353f5f1d562d3b521cd77b5d18056f752a56c5d25480946496e6f670aff1910f9a2e7543a5522adb6e4fc7e38af829f3213b566e18cb28a8280deddcc045"' :
                                        'id="xs-injectables-links-module-ChatModule-abe4353f5f1d562d3b521cd77b5d18056f752a56c5d25480946496e6f670aff1910f9a2e7543a5522adb6e4fc7e38af829f3213b566e18cb28a8280deddcc045"' }>
                                        <li class="link">
                                            <a href="injectables/ChatService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ChatService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/DeploymentModule.html" data-type="entity-link" >DeploymentModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-DeploymentModule-6c40251db8c432a296291efe62d4728c788b908ab4e16748d674300308d5894f772bceb6a55a45345e275aea2e47c89fce0e5c47577b00221221480a543bc928"' : 'data-bs-target="#xs-controllers-links-module-DeploymentModule-6c40251db8c432a296291efe62d4728c788b908ab4e16748d674300308d5894f772bceb6a55a45345e275aea2e47c89fce0e5c47577b00221221480a543bc928"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-DeploymentModule-6c40251db8c432a296291efe62d4728c788b908ab4e16748d674300308d5894f772bceb6a55a45345e275aea2e47c89fce0e5c47577b00221221480a543bc928"' :
                                            'id="xs-controllers-links-module-DeploymentModule-6c40251db8c432a296291efe62d4728c788b908ab4e16748d674300308d5894f772bceb6a55a45345e275aea2e47c89fce0e5c47577b00221221480a543bc928"' }>
                                            <li class="link">
                                                <a href="controllers/DeploymentController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeploymentController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-DeploymentModule-6c40251db8c432a296291efe62d4728c788b908ab4e16748d674300308d5894f772bceb6a55a45345e275aea2e47c89fce0e5c47577b00221221480a543bc928"' : 'data-bs-target="#xs-injectables-links-module-DeploymentModule-6c40251db8c432a296291efe62d4728c788b908ab4e16748d674300308d5894f772bceb6a55a45345e275aea2e47c89fce0e5c47577b00221221480a543bc928"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-DeploymentModule-6c40251db8c432a296291efe62d4728c788b908ab4e16748d674300308d5894f772bceb6a55a45345e275aea2e47c89fce0e5c47577b00221221480a543bc928"' :
                                        'id="xs-injectables-links-module-DeploymentModule-6c40251db8c432a296291efe62d4728c788b908ab4e16748d674300308d5894f772bceb6a55a45345e275aea2e47c89fce0e5c47577b00221221480a543bc928"' }>
                                        <li class="link">
                                            <a href="injectables/DeploymentService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeploymentService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/FireBrigadeModule.html" data-type="entity-link" >FireBrigadeModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-FireBrigadeModule-1a178ce24fbf725c46989a3779c28d45e014a91b60158b2dd929ef563d51593a7c196fe720eaa560181d3cf91900be4654e6845f65f3b1ce09f32db2c3fe9ee8"' : 'data-bs-target="#xs-controllers-links-module-FireBrigadeModule-1a178ce24fbf725c46989a3779c28d45e014a91b60158b2dd929ef563d51593a7c196fe720eaa560181d3cf91900be4654e6845f65f3b1ce09f32db2c3fe9ee8"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-FireBrigadeModule-1a178ce24fbf725c46989a3779c28d45e014a91b60158b2dd929ef563d51593a7c196fe720eaa560181d3cf91900be4654e6845f65f3b1ce09f32db2c3fe9ee8"' :
                                            'id="xs-controllers-links-module-FireBrigadeModule-1a178ce24fbf725c46989a3779c28d45e014a91b60158b2dd929ef563d51593a7c196fe720eaa560181d3cf91900be4654e6845f65f3b1ce09f32db2c3fe9ee8"' }>
                                            <li class="link">
                                                <a href="controllers/FireBrigadeController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FireBrigadeController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-FireBrigadeModule-1a178ce24fbf725c46989a3779c28d45e014a91b60158b2dd929ef563d51593a7c196fe720eaa560181d3cf91900be4654e6845f65f3b1ce09f32db2c3fe9ee8"' : 'data-bs-target="#xs-injectables-links-module-FireBrigadeModule-1a178ce24fbf725c46989a3779c28d45e014a91b60158b2dd929ef563d51593a7c196fe720eaa560181d3cf91900be4654e6845f65f3b1ce09f32db2c3fe9ee8"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-FireBrigadeModule-1a178ce24fbf725c46989a3779c28d45e014a91b60158b2dd929ef563d51593a7c196fe720eaa560181d3cf91900be4654e6845f65f3b1ce09f32db2c3fe9ee8"' :
                                        'id="xs-injectables-links-module-FireBrigadeModule-1a178ce24fbf725c46989a3779c28d45e014a91b60158b2dd929ef563d51593a7c196fe720eaa560181d3cf91900be4654e6845f65f3b1ce09f32db2c3fe9ee8"' }>
                                        <li class="link">
                                            <a href="injectables/FireBrigadeService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FireBrigadeService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/LicenseModule.html" data-type="entity-link" >LicenseModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-LicenseModule-347a3eab2f3a96ea21f3fa8ca79347fb742ea83b041932909c58e776d4ea56c1ac077862f153cc12d7d0201f0901355574de6ceff3071766e3e71c0515ba0939"' : 'data-bs-target="#xs-controllers-links-module-LicenseModule-347a3eab2f3a96ea21f3fa8ca79347fb742ea83b041932909c58e776d4ea56c1ac077862f153cc12d7d0201f0901355574de6ceff3071766e3e71c0515ba0939"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-LicenseModule-347a3eab2f3a96ea21f3fa8ca79347fb742ea83b041932909c58e776d4ea56c1ac077862f153cc12d7d0201f0901355574de6ceff3071766e3e71c0515ba0939"' :
                                            'id="xs-controllers-links-module-LicenseModule-347a3eab2f3a96ea21f3fa8ca79347fb742ea83b041932909c58e776d4ea56c1ac077862f153cc12d7d0201f0901355574de6ceff3071766e3e71c0515ba0939"' }>
                                            <li class="link">
                                                <a href="controllers/LicenseController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LicenseController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-LicenseModule-347a3eab2f3a96ea21f3fa8ca79347fb742ea83b041932909c58e776d4ea56c1ac077862f153cc12d7d0201f0901355574de6ceff3071766e3e71c0515ba0939"' : 'data-bs-target="#xs-injectables-links-module-LicenseModule-347a3eab2f3a96ea21f3fa8ca79347fb742ea83b041932909c58e776d4ea56c1ac077862f153cc12d7d0201f0901355574de6ceff3071766e3e71c0515ba0939"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-LicenseModule-347a3eab2f3a96ea21f3fa8ca79347fb742ea83b041932909c58e776d4ea56c1ac077862f153cc12d7d0201f0901355574de6ceff3071766e3e71c0515ba0939"' :
                                        'id="xs-injectables-links-module-LicenseModule-347a3eab2f3a96ea21f3fa8ca79347fb742ea83b041932909c58e776d4ea56c1ac077862f153cc12d7d0201f0901355574de6ceff3071766e3e71c0515ba0939"' }>
                                        <li class="link">
                                            <a href="injectables/LicenseService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LicenseService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UserModule.html" data-type="entity-link" >UserModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UserModule-1c3e6bbfcd89fe9dcee8a31226e8cb64fc1bbb4cde9de690b62bfbe3fbcfffa0b0b464f27c88c1b902aa0633dd76324c9ad29db8e05e3d3087fd5253c2946c1f"' : 'data-bs-target="#xs-controllers-links-module-UserModule-1c3e6bbfcd89fe9dcee8a31226e8cb64fc1bbb4cde9de690b62bfbe3fbcfffa0b0b464f27c88c1b902aa0633dd76324c9ad29db8e05e3d3087fd5253c2946c1f"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UserModule-1c3e6bbfcd89fe9dcee8a31226e8cb64fc1bbb4cde9de690b62bfbe3fbcfffa0b0b464f27c88c1b902aa0633dd76324c9ad29db8e05e3d3087fd5253c2946c1f"' :
                                            'id="xs-controllers-links-module-UserModule-1c3e6bbfcd89fe9dcee8a31226e8cb64fc1bbb4cde9de690b62bfbe3fbcfffa0b0b464f27c88c1b902aa0633dd76324c9ad29db8e05e3d3087fd5253c2946c1f"' }>
                                            <li class="link">
                                                <a href="controllers/UserController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UserController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UserModule-1c3e6bbfcd89fe9dcee8a31226e8cb64fc1bbb4cde9de690b62bfbe3fbcfffa0b0b464f27c88c1b902aa0633dd76324c9ad29db8e05e3d3087fd5253c2946c1f"' : 'data-bs-target="#xs-injectables-links-module-UserModule-1c3e6bbfcd89fe9dcee8a31226e8cb64fc1bbb4cde9de690b62bfbe3fbcfffa0b0b464f27c88c1b902aa0633dd76324c9ad29db8e05e3d3087fd5253c2946c1f"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UserModule-1c3e6bbfcd89fe9dcee8a31226e8cb64fc1bbb4cde9de690b62bfbe3fbcfffa0b0b464f27c88c1b902aa0633dd76324c9ad29db8e05e3d3087fd5253c2946c1f"' :
                                        'id="xs-injectables-links-module-UserModule-1c3e6bbfcd89fe9dcee8a31226e8cb64fc1bbb4cde9de690b62bfbe3fbcfffa0b0b464f27c88c1b902aa0633dd76324c9ad29db8e05e3d3087fd5253c2946c1f"' }>
                                        <li class="link">
                                            <a href="injectables/UserService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UserService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/VehicleModule.html" data-type="entity-link" >VehicleModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-VehicleModule-fdccf5dc8c32a8254cf2f9202ae9e7a856ad4d717c537a792e2b4321c1eb7e1813af069475aade436911b4b73d9b20f73a884afd3a0226938a6a6263001f1532"' : 'data-bs-target="#xs-controllers-links-module-VehicleModule-fdccf5dc8c32a8254cf2f9202ae9e7a856ad4d717c537a792e2b4321c1eb7e1813af069475aade436911b4b73d9b20f73a884afd3a0226938a6a6263001f1532"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-VehicleModule-fdccf5dc8c32a8254cf2f9202ae9e7a856ad4d717c537a792e2b4321c1eb7e1813af069475aade436911b4b73d9b20f73a884afd3a0226938a6a6263001f1532"' :
                                            'id="xs-controllers-links-module-VehicleModule-fdccf5dc8c32a8254cf2f9202ae9e7a856ad4d717c537a792e2b4321c1eb7e1813af069475aade436911b4b73d9b20f73a884afd3a0226938a6a6263001f1532"' }>
                                            <li class="link">
                                                <a href="controllers/VehicleController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >VehicleController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-VehicleModule-fdccf5dc8c32a8254cf2f9202ae9e7a856ad4d717c537a792e2b4321c1eb7e1813af069475aade436911b4b73d9b20f73a884afd3a0226938a6a6263001f1532"' : 'data-bs-target="#xs-injectables-links-module-VehicleModule-fdccf5dc8c32a8254cf2f9202ae9e7a856ad4d717c537a792e2b4321c1eb7e1813af069475aade436911b4b73d9b20f73a884afd3a0226938a6a6263001f1532"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-VehicleModule-fdccf5dc8c32a8254cf2f9202ae9e7a856ad4d717c537a792e2b4321c1eb7e1813af069475aade436911b4b73d9b20f73a884afd3a0226938a6a6263001f1532"' :
                                        'id="xs-injectables-links-module-VehicleModule-fdccf5dc8c32a8254cf2f9202ae9e7a856ad4d717c537a792e2b4321c1eb7e1813af069475aade436911b4b73d9b20f73a884afd3a0226938a6a6263001f1532"' }>
                                        <li class="link">
                                            <a href="injectables/VehicleService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >VehicleService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/WorkTimeModule.html" data-type="entity-link" >WorkTimeModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-WorkTimeModule-97c67e3156c3184bd4fccfd57887da5f3b34290fe16d41483df5fec4de750645003186497c04a0e02fb7aeac590cf8fb8e37d4ce2667c486b2ae261303b14a18"' : 'data-bs-target="#xs-controllers-links-module-WorkTimeModule-97c67e3156c3184bd4fccfd57887da5f3b34290fe16d41483df5fec4de750645003186497c04a0e02fb7aeac590cf8fb8e37d4ce2667c486b2ae261303b14a18"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-WorkTimeModule-97c67e3156c3184bd4fccfd57887da5f3b34290fe16d41483df5fec4de750645003186497c04a0e02fb7aeac590cf8fb8e37d4ce2667c486b2ae261303b14a18"' :
                                            'id="xs-controllers-links-module-WorkTimeModule-97c67e3156c3184bd4fccfd57887da5f3b34290fe16d41483df5fec4de750645003186497c04a0e02fb7aeac590cf8fb8e37d4ce2667c486b2ae261303b14a18"' }>
                                            <li class="link">
                                                <a href="controllers/WorkTimeController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >WorkTimeController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-WorkTimeModule-97c67e3156c3184bd4fccfd57887da5f3b34290fe16d41483df5fec4de750645003186497c04a0e02fb7aeac590cf8fb8e37d4ce2667c486b2ae261303b14a18"' : 'data-bs-target="#xs-injectables-links-module-WorkTimeModule-97c67e3156c3184bd4fccfd57887da5f3b34290fe16d41483df5fec4de750645003186497c04a0e02fb7aeac590cf8fb8e37d4ce2667c486b2ae261303b14a18"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-WorkTimeModule-97c67e3156c3184bd4fccfd57887da5f3b34290fe16d41483df5fec4de750645003186497c04a0e02fb7aeac590cf8fb8e37d4ce2667c486b2ae261303b14a18"' :
                                        'id="xs-injectables-links-module-WorkTimeModule-97c67e3156c3184bd4fccfd57887da5f3b34290fe16d41483df5fec4de750645003186497c04a0e02fb7aeac590cf8fb8e37d4ce2667c486b2ae261303b14a18"' }>
                                        <li class="link">
                                            <a href="injectables/WorkTimeService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >WorkTimeService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#controllers-links"' :
                                'data-bs-target="#xs-controllers-links"' }>
                                <span class="icon ion-md-swap"></span>
                                <span>Controllers</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="controllers-links"' : 'id="xs-controllers-links"' }>
                                <li class="link">
                                    <a href="controllers/BlackBoardController.html" data-type="entity-link" >BlackBoardController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/CalendarController.html" data-type="entity-link" >CalendarController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/ChatController.html" data-type="entity-link" >ChatController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/DeploymentController.html" data-type="entity-link" >DeploymentController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/FireBrigadeController.html" data-type="entity-link" >FireBrigadeController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/LicenseController.html" data-type="entity-link" >LicenseController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/UserController.html" data-type="entity-link" >UserController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/VehicleController.html" data-type="entity-link" >VehicleController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/WorkTimeController.html" data-type="entity-link" >WorkTimeController</a>
                                </li>
                            </ul>
                        </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#entities-links"' :
                                'data-bs-target="#xs-entities-links"' }>
                                <span class="icon ion-ios-apps"></span>
                                <span>Entities</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="entities-links"' : 'id="xs-entities-links"' }>
                                <li class="link">
                                    <a href="entities/Appointment.html" data-type="entity-link" >Appointment</a>
                                </li>
                                <li class="link">
                                    <a href="entities/BlackBoard.html" data-type="entity-link" >BlackBoard</a>
                                </li>
                                <li class="link">
                                    <a href="entities/BlackBoardEntry.html" data-type="entity-link" >BlackBoardEntry</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Calendar.html" data-type="entity-link" >Calendar</a>
                                </li>
                                <li class="link">
                                    <a href="entities/CertifiedCourse.html" data-type="entity-link" >CertifiedCourse</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Chat.html" data-type="entity-link" >Chat</a>
                                </li>
                                <li class="link">
                                    <a href="entities/CreateFireBrigadeRequest.html" data-type="entity-link" >CreateFireBrigadeRequest</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Deployment.html" data-type="entity-link" >Deployment</a>
                                </li>
                                <li class="link">
                                    <a href="entities/DeploymentPicture.html" data-type="entity-link" >DeploymentPicture</a>
                                </li>
                                <li class="link">
                                    <a href="entities/DeploymentStorage.html" data-type="entity-link" >DeploymentStorage</a>
                                </li>
                                <li class="link">
                                    <a href="entities/DistrictChatMap.html" data-type="entity-link" >DistrictChatMap</a>
                                </li>
                                <li class="link">
                                    <a href="entities/FireBrigade.html" data-type="entity-link" >FireBrigade</a>
                                </li>
                                <li class="link">
                                    <a href="entities/FireBrigadeChat.html" data-type="entity-link" >FireBrigadeChat</a>
                                </li>
                                <li class="link">
                                    <a href="entities/FireBrigadePicture.html" data-type="entity-link" >FireBrigadePicture</a>
                                </li>
                                <li class="link">
                                    <a href="entities/JoinFireBrigadeRequest.html" data-type="entity-link" >JoinFireBrigadeRequest</a>
                                </li>
                                <li class="link">
                                    <a href="entities/License.html" data-type="entity-link" >License</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Message.html" data-type="entity-link" >Message</a>
                                </li>
                                <li class="link">
                                    <a href="entities/NormalChat.html" data-type="entity-link" >NormalChat</a>
                                </li>
                                <li class="link">
                                    <a href="entities/User.html" data-type="entity-link" >User</a>
                                </li>
                                <li class="link">
                                    <a href="entities/UserCredentials.html" data-type="entity-link" >UserCredentials</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Vehicle.html" data-type="entity-link" >Vehicle</a>
                                </li>
                                <li class="link">
                                    <a href="entities/VehicleEquipment.html" data-type="entity-link" >VehicleEquipment</a>
                                </li>
                                <li class="link">
                                    <a href="entities/VehiclePicture.html" data-type="entity-link" >VehiclePicture</a>
                                </li>
                                <li class="link">
                                    <a href="entities/WorkTime.html" data-type="entity-link" >WorkTime</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/AddPictureDto.html" data-type="entity-link" >AddPictureDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/AssignEntryDto.html" data-type="entity-link" >AssignEntryDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CertifiedCourseDto.html" data-type="entity-link" >CertifiedCourseDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/ChatGateway.html" data-type="entity-link" >ChatGateway</a>
                            </li>
                            <li class="link">
                                <a href="classes/ChatListItem.html" data-type="entity-link" >ChatListItem</a>
                            </li>
                            <li class="link">
                                <a href="classes/ConfirmCreateRequestDto.html" data-type="entity-link" >ConfirmCreateRequestDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/Constants.html" data-type="entity-link" >Constants</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateDeploymentDto.html" data-type="entity-link" >CreateDeploymentDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateFireBrigadeDto.html" data-type="entity-link" >CreateFireBrigadeDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/EditEquipmentDto.html" data-type="entity-link" >EditEquipmentDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/EditUserDto.html" data-type="entity-link" >EditUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/EditVehicleDto.html" data-type="entity-link" >EditVehicleDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/FireBrigadeListItem.html" data-type="entity-link" >FireBrigadeListItem</a>
                            </li>
                            <li class="link">
                                <a href="classes/JoinFireBrigadeDto.html" data-type="entity-link" >JoinFireBrigadeDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/LoginUserDto.html" data-type="entity-link" >LoginUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PostAppointmentDto.html" data-type="entity-link" >PostAppointmentDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PostBlackBoardEntryDto.html" data-type="entity-link" >PostBlackBoardEntryDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PostChatRequestDto.html" data-type="entity-link" >PostChatRequestDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PostEquipmentDto.html" data-type="entity-link" >PostEquipmentDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PostMessageDto.html" data-type="entity-link" >PostMessageDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PostVehicleDto.html" data-type="entity-link" >PostVehicleDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/setUserFireBrigadeDto.html" data-type="entity-link" >setUserFireBrigadeDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/WorkTimeDto.html" data-type="entity-link" >WorkTimeDto</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/BlackBoardService.html" data-type="entity-link" >BlackBoardService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CalendarService.html" data-type="entity-link" >CalendarService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ChatService.html" data-type="entity-link" >ChatService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DeploymentService.html" data-type="entity-link" >DeploymentService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/FireBrigadeService.html" data-type="entity-link" >FireBrigadeService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LicenseService.html" data-type="entity-link" >LicenseService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UserService.html" data-type="entity-link" >UserService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/VehicleService.html" data-type="entity-link" >VehicleService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/WorkTimeService.html" data-type="entity-link" >WorkTimeService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});