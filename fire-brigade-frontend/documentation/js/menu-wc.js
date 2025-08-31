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
                    <a href="index.html" data-type="index-link">fire-brigade-frontend documentation</a>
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
                                <a href="modules/AddDeploymentModule.html" data-type="entity-link" >AddDeploymentModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-AddDeploymentModule-c5978c994a73948361a4604a2ea9fa739c652f907d2c6661ccba4a296ae2b3e16cb3e2f1d4affc85ab721ea239d94318fd5fe32f89193bc8c668edb53dc79d81"' : 'data-bs-target="#xs-components-links-module-AddDeploymentModule-c5978c994a73948361a4604a2ea9fa739c652f907d2c6661ccba4a296ae2b3e16cb3e2f1d4affc85ab721ea239d94318fd5fe32f89193bc8c668edb53dc79d81"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-AddDeploymentModule-c5978c994a73948361a4604a2ea9fa739c652f907d2c6661ccba4a296ae2b3e16cb3e2f1d4affc85ab721ea239d94318fd5fe32f89193bc8c668edb53dc79d81"' :
                                            'id="xs-components-links-module-AddDeploymentModule-c5978c994a73948361a4604a2ea9fa739c652f907d2c6661ccba4a296ae2b3e16cb3e2f1d4affc85ab721ea239d94318fd5fe32f89193bc8c668edb53dc79d81"' }>
                                            <li class="link">
                                                <a href="components/AddDeploymentComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AddDeploymentComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-AppModule-385e5cc382c6ca5247d9cae0087525b9780d48115f208413a84821e4ff50b6043f79d784ca0de77b25e9aeac50c7ce603cbc35281eefff0186a4e29a062b7946"' : 'data-bs-target="#xs-components-links-module-AppModule-385e5cc382c6ca5247d9cae0087525b9780d48115f208413a84821e4ff50b6043f79d784ca0de77b25e9aeac50c7ce603cbc35281eefff0186a4e29a062b7946"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-AppModule-385e5cc382c6ca5247d9cae0087525b9780d48115f208413a84821e4ff50b6043f79d784ca0de77b25e9aeac50c7ce603cbc35281eefff0186a4e29a062b7946"' :
                                            'id="xs-components-links-module-AppModule-385e5cc382c6ca5247d9cae0087525b9780d48115f208413a84821e4ff50b6043f79d784ca0de77b25e9aeac50c7ce603cbc35281eefff0186a4e29a062b7946"' }>
                                            <li class="link">
                                                <a href="components/AppComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/AppRoutingModule.html" data-type="entity-link" >AppRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/BlackBoardAndCalendarModule.html" data-type="entity-link" >BlackBoardAndCalendarModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-BlackBoardAndCalendarModule-2ac3eae8bd23bc0592abdde9f0fdf7e5841d9673db20c1a30b5021ec18da715a636c066ba7d1758f70e9daac6d0d714b686034f76ef17f41f16665345d6235b8"' : 'data-bs-target="#xs-components-links-module-BlackBoardAndCalendarModule-2ac3eae8bd23bc0592abdde9f0fdf7e5841d9673db20c1a30b5021ec18da715a636c066ba7d1758f70e9daac6d0d714b686034f76ef17f41f16665345d6235b8"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-BlackBoardAndCalendarModule-2ac3eae8bd23bc0592abdde9f0fdf7e5841d9673db20c1a30b5021ec18da715a636c066ba7d1758f70e9daac6d0d714b686034f76ef17f41f16665345d6235b8"' :
                                            'id="xs-components-links-module-BlackBoardAndCalendarModule-2ac3eae8bd23bc0592abdde9f0fdf7e5841d9673db20c1a30b5021ec18da715a636c066ba7d1758f70e9daac6d0d714b686034f76ef17f41f16665345d6235b8"' }>
                                            <li class="link">
                                                <a href="components/BlackBoardAndCalendarComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BlackBoardAndCalendarComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/CalendarModule.html" data-type="entity-link" >CalendarModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/ChatModule.html" data-type="entity-link" >ChatModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-ChatModule-fe32e019e6c9ded17b7166f7f68e833363eb5cb5e8f23617531f9ef4d436b9b20c81bc53407ee85a704be095b2b8c2ac85829b48d61527dc8b69794711540795"' : 'data-bs-target="#xs-components-links-module-ChatModule-fe32e019e6c9ded17b7166f7f68e833363eb5cb5e8f23617531f9ef4d436b9b20c81bc53407ee85a704be095b2b8c2ac85829b48d61527dc8b69794711540795"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-ChatModule-fe32e019e6c9ded17b7166f7f68e833363eb5cb5e8f23617531f9ef4d436b9b20c81bc53407ee85a704be095b2b8c2ac85829b48d61527dc8b69794711540795"' :
                                            'id="xs-components-links-module-ChatModule-fe32e019e6c9ded17b7166f7f68e833363eb5cb5e8f23617531f9ef4d436b9b20c81bc53407ee85a704be095b2b8c2ac85829b48d61527dc8b69794711540795"' }>
                                            <li class="link">
                                                <a href="components/ChatComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ChatComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/CreateFireBrigadeModule.html" data-type="entity-link" >CreateFireBrigadeModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-CreateFireBrigadeModule-6e9d3d9cb93b9d316b3651e1c1e7ea8c1f01388da19ad38e59e1815e896f276c62bc9169c372cf0e7b34779f14cacc858b8fd6d2b34794a761d7430c4bd1c5e8"' : 'data-bs-target="#xs-components-links-module-CreateFireBrigadeModule-6e9d3d9cb93b9d316b3651e1c1e7ea8c1f01388da19ad38e59e1815e896f276c62bc9169c372cf0e7b34779f14cacc858b8fd6d2b34794a761d7430c4bd1c5e8"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-CreateFireBrigadeModule-6e9d3d9cb93b9d316b3651e1c1e7ea8c1f01388da19ad38e59e1815e896f276c62bc9169c372cf0e7b34779f14cacc858b8fd6d2b34794a761d7430c4bd1c5e8"' :
                                            'id="xs-components-links-module-CreateFireBrigadeModule-6e9d3d9cb93b9d316b3651e1c1e7ea8c1f01388da19ad38e59e1815e896f276c62bc9169c372cf0e7b34779f14cacc858b8fd6d2b34794a761d7430c4bd1c5e8"' }>
                                            <li class="link">
                                                <a href="components/CreateFireBrigadeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CreateFireBrigadeComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/CreateUserModule.html" data-type="entity-link" >CreateUserModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-CreateUserModule-453eca4d5f25056e860748684fc886dedae7e4e74e13800d80a34f4914171f6b35e9f554c66558198d7753c13cfeb45d156ca420469e9d15188a87c9e056500d"' : 'data-bs-target="#xs-components-links-module-CreateUserModule-453eca4d5f25056e860748684fc886dedae7e4e74e13800d80a34f4914171f6b35e9f554c66558198d7753c13cfeb45d156ca420469e9d15188a87c9e056500d"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-CreateUserModule-453eca4d5f25056e860748684fc886dedae7e4e74e13800d80a34f4914171f6b35e9f554c66558198d7753c13cfeb45d156ca420469e9d15188a87c9e056500d"' :
                                            'id="xs-components-links-module-CreateUserModule-453eca4d5f25056e860748684fc886dedae7e4e74e13800d80a34f4914171f6b35e9f554c66558198d7753c13cfeb45d156ca420469e9d15188a87c9e056500d"' }>
                                            <li class="link">
                                                <a href="components/CreateUserComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CreateUserComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/DeploymentModule.html" data-type="entity-link" >DeploymentModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-DeploymentModule-1516e74cbb4d905120fd3a2d1a07f2528a128a720c4d09896776d7aae72fd3734bcb5734457967f917a8915a063ff3987577886442e6d4bed459f80d05d3c6e5"' : 'data-bs-target="#xs-components-links-module-DeploymentModule-1516e74cbb4d905120fd3a2d1a07f2528a128a720c4d09896776d7aae72fd3734bcb5734457967f917a8915a063ff3987577886442e6d4bed459f80d05d3c6e5"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-DeploymentModule-1516e74cbb4d905120fd3a2d1a07f2528a128a720c4d09896776d7aae72fd3734bcb5734457967f917a8915a063ff3987577886442e6d4bed459f80d05d3c6e5"' :
                                            'id="xs-components-links-module-DeploymentModule-1516e74cbb4d905120fd3a2d1a07f2528a128a720c4d09896776d7aae72fd3734bcb5734457967f917a8915a063ff3987577886442e6d4bed459f80d05d3c6e5"' }>
                                            <li class="link">
                                                <a href="components/DeploymentComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeploymentComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/EditUserDialogModule.html" data-type="entity-link" >EditUserDialogModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-EditUserDialogModule-b77641bb607dac968c5e52f3ab0782414d82557fbed9c29f66467607e793a25a428bf2c057c77d68af1e92cfb9852417d07a195bf09c9cd74f83029dfb71a239"' : 'data-bs-target="#xs-components-links-module-EditUserDialogModule-b77641bb607dac968c5e52f3ab0782414d82557fbed9c29f66467607e793a25a428bf2c057c77d68af1e92cfb9852417d07a195bf09c9cd74f83029dfb71a239"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-EditUserDialogModule-b77641bb607dac968c5e52f3ab0782414d82557fbed9c29f66467607e793a25a428bf2c057c77d68af1e92cfb9852417d07a195bf09c9cd74f83029dfb71a239"' :
                                            'id="xs-components-links-module-EditUserDialogModule-b77641bb607dac968c5e52f3ab0782414d82557fbed9c29f66467607e793a25a428bf2c057c77d68af1e92cfb9852417d07a195bf09c9cd74f83029dfb71a239"' }>
                                            <li class="link">
                                                <a href="components/EditUserDialogComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EditUserDialogComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/EditUserModule.html" data-type="entity-link" >EditUserModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-EditUserModule-6daff2c34cb5d1f0ba30686886ef0e2c372254793f25fe467a8a4107f2941e2a4cb5a9a81d52dba933e590a10402482aae85db4d940ab8dda785adbb4187d31f"' : 'data-bs-target="#xs-components-links-module-EditUserModule-6daff2c34cb5d1f0ba30686886ef0e2c372254793f25fe467a8a4107f2941e2a4cb5a9a81d52dba933e590a10402482aae85db4d940ab8dda785adbb4187d31f"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-EditUserModule-6daff2c34cb5d1f0ba30686886ef0e2c372254793f25fe467a8a4107f2941e2a4cb5a9a81d52dba933e590a10402482aae85db4d940ab8dda785adbb4187d31f"' :
                                            'id="xs-components-links-module-EditUserModule-6daff2c34cb5d1f0ba30686886ef0e2c372254793f25fe467a8a4107f2941e2a4cb5a9a81d52dba933e590a10402482aae85db4d940ab8dda785adbb4187d31f"' }>
                                            <li class="link">
                                                <a href="components/EditUserComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EditUserComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/GalleryModule.html" data-type="entity-link" >GalleryModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-GalleryModule-e40896ef003c0c455a415bb1b949bf18b84206293ad8fe65267b8e732769820f3f43bafd5cf6d3cddd52e37cde256dc7a2da6965019e10c3d645fa41d6971cf2"' : 'data-bs-target="#xs-components-links-module-GalleryModule-e40896ef003c0c455a415bb1b949bf18b84206293ad8fe65267b8e732769820f3f43bafd5cf6d3cddd52e37cde256dc7a2da6965019e10c3d645fa41d6971cf2"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-GalleryModule-e40896ef003c0c455a415bb1b949bf18b84206293ad8fe65267b8e732769820f3f43bafd5cf6d3cddd52e37cde256dc7a2da6965019e10c3d645fa41d6971cf2"' :
                                            'id="xs-components-links-module-GalleryModule-e40896ef003c0c455a415bb1b949bf18b84206293ad8fe65267b8e732769820f3f43bafd5cf6d3cddd52e37cde256dc7a2da6965019e10c3d645fa41d6971cf2"' }>
                                            <li class="link">
                                                <a href="components/GalleryComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GalleryComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/HomeModule.html" data-type="entity-link" >HomeModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-HomeModule-742e4776be3a6864a3987c5914894bc94b5a01291fe765b525e7b1ca132fe0243c631080a7345400da59ed65276c030c46985c32d106f9ad9c897488d739687e"' : 'data-bs-target="#xs-components-links-module-HomeModule-742e4776be3a6864a3987c5914894bc94b5a01291fe765b525e7b1ca132fe0243c631080a7345400da59ed65276c030c46985c32d106f9ad9c897488d739687e"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-HomeModule-742e4776be3a6864a3987c5914894bc94b5a01291fe765b525e7b1ca132fe0243c631080a7345400da59ed65276c030c46985c32d106f9ad9c897488d739687e"' :
                                            'id="xs-components-links-module-HomeModule-742e4776be3a6864a3987c5914894bc94b5a01291fe765b525e7b1ca132fe0243c631080a7345400da59ed65276c030c46985c32d106f9ad9c897488d739687e"' }>
                                            <li class="link">
                                                <a href="components/HomeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HomeComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/MemberModule.html" data-type="entity-link" >MemberModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-MemberModule-b74acf4ab8dbb463aafe4a24f8a4ec07ce544f70f97a4c3ce0c67006ddd00ba95611c3aaad3ec20bcac5d6b794f65dd7cd268ed7acf608dbc81b8e74264145d7"' : 'data-bs-target="#xs-components-links-module-MemberModule-b74acf4ab8dbb463aafe4a24f8a4ec07ce544f70f97a4c3ce0c67006ddd00ba95611c3aaad3ec20bcac5d6b794f65dd7cd268ed7acf608dbc81b8e74264145d7"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-MemberModule-b74acf4ab8dbb463aafe4a24f8a4ec07ce544f70f97a4c3ce0c67006ddd00ba95611c3aaad3ec20bcac5d6b794f65dd7cd268ed7acf608dbc81b8e74264145d7"' :
                                            'id="xs-components-links-module-MemberModule-b74acf4ab8dbb463aafe4a24f8a4ec07ce544f70f97a4c3ce0c67006ddd00ba95611c3aaad3ec20bcac5d6b794f65dd7cd268ed7acf608dbc81b8e74264145d7"' }>
                                            <li class="link">
                                                <a href="components/MemberComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MemberComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/MemberOverviewModule.html" data-type="entity-link" >MemberOverviewModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-MemberOverviewModule-fdddd2d19541c81515711369f615097ab3afe43315be8999547c33d08c224c10f2cb5d10e2bcdbd9278476a849625ba8e52b765f471f1aebf148f54714cffbbb"' : 'data-bs-target="#xs-components-links-module-MemberOverviewModule-fdddd2d19541c81515711369f615097ab3afe43315be8999547c33d08c224c10f2cb5d10e2bcdbd9278476a849625ba8e52b765f471f1aebf148f54714cffbbb"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-MemberOverviewModule-fdddd2d19541c81515711369f615097ab3afe43315be8999547c33d08c224c10f2cb5d10e2bcdbd9278476a849625ba8e52b765f471f1aebf148f54714cffbbb"' :
                                            'id="xs-components-links-module-MemberOverviewModule-fdddd2d19541c81515711369f615097ab3afe43315be8999547c33d08c224c10f2cb5d10e2bcdbd9278476a849625ba8e52b765f471f1aebf148f54714cffbbb"' }>
                                            <li class="link">
                                                <a href="components/MemberOverviewComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MemberOverviewComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/OverviewModule.html" data-type="entity-link" >OverviewModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-OverviewModule-377a74a65db32f5c52c67a5294d063cdd6627e9aaa583d945fb2e49366c858a11925bd19447f704ae5fde05a86aa14d1f7da1750e92c8b6a5747f8013e861855"' : 'data-bs-target="#xs-components-links-module-OverviewModule-377a74a65db32f5c52c67a5294d063cdd6627e9aaa583d945fb2e49366c858a11925bd19447f704ae5fde05a86aa14d1f7da1750e92c8b6a5747f8013e861855"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-OverviewModule-377a74a65db32f5c52c67a5294d063cdd6627e9aaa583d945fb2e49366c858a11925bd19447f704ae5fde05a86aa14d1f7da1750e92c8b6a5747f8013e861855"' :
                                            'id="xs-components-links-module-OverviewModule-377a74a65db32f5c52c67a5294d063cdd6627e9aaa583d945fb2e49366c858a11925bd19447f704ae5fde05a86aa14d1f7da1750e92c8b6a5747f8013e861855"' }>
                                            <li class="link">
                                                <a href="components/CalendarComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CalendarComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/OverviewComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >OverviewComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TasksComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TasksComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/SearchFireBrigadeModule.html" data-type="entity-link" >SearchFireBrigadeModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-SearchFireBrigadeModule-bb6446a25c4fd8e48cb3c55a3fb5c312ce52765355a3262255214a2d46302f99c807ab39e30047ddd090d8de7b5c38a04e6f917eec94db587e57ac6381c45a8d"' : 'data-bs-target="#xs-components-links-module-SearchFireBrigadeModule-bb6446a25c4fd8e48cb3c55a3fb5c312ce52765355a3262255214a2d46302f99c807ab39e30047ddd090d8de7b5c38a04e6f917eec94db587e57ac6381c45a8d"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-SearchFireBrigadeModule-bb6446a25c4fd8e48cb3c55a3fb5c312ce52765355a3262255214a2d46302f99c807ab39e30047ddd090d8de7b5c38a04e6f917eec94db587e57ac6381c45a8d"' :
                                            'id="xs-components-links-module-SearchFireBrigadeModule-bb6446a25c4fd8e48cb3c55a3fb5c312ce52765355a3262255214a2d46302f99c807ab39e30047ddd090d8de7b5c38a04e6f917eec94db587e57ac6381c45a8d"' }>
                                            <li class="link">
                                                <a href="components/SearchFireBrigadeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SearchFireBrigadeComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/TasksModule.html" data-type="entity-link" >TasksModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/TermsOfRightsModalModule.html" data-type="entity-link" >TermsOfRightsModalModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-TermsOfRightsModalModule-07a469390e7cb3b176906d36d5711ba8a2e06e9db34a25d6cca2ce75031d4949b53865e2981cee40d04ce2ecfb521a9a2fc48a247cb8a2370db548e0d659b564"' : 'data-bs-target="#xs-components-links-module-TermsOfRightsModalModule-07a469390e7cb3b176906d36d5711ba8a2e06e9db34a25d6cca2ce75031d4949b53865e2981cee40d04ce2ecfb521a9a2fc48a247cb8a2370db548e0d659b564"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-TermsOfRightsModalModule-07a469390e7cb3b176906d36d5711ba8a2e06e9db34a25d6cca2ce75031d4949b53865e2981cee40d04ce2ecfb521a9a2fc48a247cb8a2370db548e0d659b564"' :
                                            'id="xs-components-links-module-TermsOfRightsModalModule-07a469390e7cb3b176906d36d5711ba8a2e06e9db34a25d6cca2ce75031d4949b53865e2981cee40d04ce2ecfb521a9a2fc48a247cb8a2370db548e0d659b564"' }>
                                            <li class="link">
                                                <a href="components/TermsOfRightsModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TermsOfRightsModalComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/TermsOfRightsModule.html" data-type="entity-link" >TermsOfRightsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-TermsOfRightsModule-ef9277d281829c670e88c6b7896eee5849f0ff51beea586052ca12821d5fea837a455bcbfa881d3565bc445355fa60764ecb60d1d25720f568d65777561cd897"' : 'data-bs-target="#xs-components-links-module-TermsOfRightsModule-ef9277d281829c670e88c6b7896eee5849f0ff51beea586052ca12821d5fea837a455bcbfa881d3565bc445355fa60764ecb60d1d25720f568d65777561cd897"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-TermsOfRightsModule-ef9277d281829c670e88c6b7896eee5849f0ff51beea586052ca12821d5fea837a455bcbfa881d3565bc445355fa60764ecb60d1d25720f568d65777561cd897"' :
                                            'id="xs-components-links-module-TermsOfRightsModule-ef9277d281829c670e88c6b7896eee5849f0ff51beea586052ca12821d5fea837a455bcbfa881d3565bc445355fa60764ecb60d1d25720f568d65777561cd897"' }>
                                            <li class="link">
                                                <a href="components/TermsOfRightsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TermsOfRightsComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/VehicleModule.html" data-type="entity-link" >VehicleModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-VehicleModule-02c807efecda62a171954c5076ff7e624b720d79817ab794aad43440a56b48fddc32bfd0293b1e355063b3850735c19fdfa56a151d949953293bd03d4c12454a"' : 'data-bs-target="#xs-components-links-module-VehicleModule-02c807efecda62a171954c5076ff7e624b720d79817ab794aad43440a56b48fddc32bfd0293b1e355063b3850735c19fdfa56a151d949953293bd03d4c12454a"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-VehicleModule-02c807efecda62a171954c5076ff7e624b720d79817ab794aad43440a56b48fddc32bfd0293b1e355063b3850735c19fdfa56a151d949953293bd03d4c12454a"' :
                                            'id="xs-components-links-module-VehicleModule-02c807efecda62a171954c5076ff7e624b720d79817ab794aad43440a56b48fddc32bfd0293b1e355063b3850735c19fdfa56a151d949953293bd03d4c12454a"' }>
                                            <li class="link">
                                                <a href="components/VehicleComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >VehicleComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/WorkTimeModule.html" data-type="entity-link" >WorkTimeModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-WorkTimeModule-c0816e31ffc1233370e65aa5753a7e25478983174c470a710c74b635b10d7113678c28a7a7b240611610cdd84eea963a1d2a510e91e1b34b947f27d1a3cb91e4"' : 'data-bs-target="#xs-components-links-module-WorkTimeModule-c0816e31ffc1233370e65aa5753a7e25478983174c470a710c74b635b10d7113678c28a7a7b240611610cdd84eea963a1d2a510e91e1b34b947f27d1a3cb91e4"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-WorkTimeModule-c0816e31ffc1233370e65aa5753a7e25478983174c470a710c74b635b10d7113678c28a7a7b240611610cdd84eea963a1d2a510e91e1b34b947f27d1a3cb91e4"' :
                                            'id="xs-components-links-module-WorkTimeModule-c0816e31ffc1233370e65aa5753a7e25478983174c470a710c74b635b10d7113678c28a7a7b240611610cdd84eea963a1d2a510e91e1b34b947f27d1a3cb91e4"' }>
                                            <li class="link">
                                                <a href="components/WorkTimeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >WorkTimeComponent</a>
                                            </li>
                                        </ul>
                                    </li>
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
                                <a href="classes/Appointment.html" data-type="entity-link" >Appointment</a>
                            </li>
                            <li class="link">
                                <a href="classes/AssignEntryDto.html" data-type="entity-link" >AssignEntryDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/BlackBoard.html" data-type="entity-link" >BlackBoard</a>
                            </li>
                            <li class="link">
                                <a href="classes/BlackBoardEntry.html" data-type="entity-link" >BlackBoardEntry</a>
                            </li>
                            <li class="link">
                                <a href="classes/BlackBoardRequest.html" data-type="entity-link" >BlackBoardRequest</a>
                            </li>
                            <li class="link">
                                <a href="classes/Calendar.html" data-type="entity-link" >Calendar</a>
                            </li>
                            <li class="link">
                                <a href="classes/Chat.html" data-type="entity-link" >Chat</a>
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
                                <a href="classes/CreateFireBrigadeRequest.html" data-type="entity-link" >CreateFireBrigadeRequest</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/Deployment.html" data-type="entity-link" >Deployment</a>
                            </li>
                            <li class="link">
                                <a href="classes/DeploymentStorage.html" data-type="entity-link" >DeploymentStorage</a>
                            </li>
                            <li class="link">
                                <a href="classes/DistrictChatMap.html" data-type="entity-link" >DistrictChatMap</a>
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
                                <a href="classes/FireBrigade.html" data-type="entity-link" >FireBrigade</a>
                            </li>
                            <li class="link">
                                <a href="classes/FireBrigadeChat.html" data-type="entity-link" >FireBrigadeChat</a>
                            </li>
                            <li class="link">
                                <a href="classes/FireBrigadeListItem.html" data-type="entity-link" >FireBrigadeListItem</a>
                            </li>
                            <li class="link">
                                <a href="classes/FireBrigadePicture.html" data-type="entity-link" >FireBrigadePicture</a>
                            </li>
                            <li class="link">
                                <a href="classes/JoinFireBrigadeDto.html" data-type="entity-link" >JoinFireBrigadeDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/JoinFireBrigadeRequest.html" data-type="entity-link" >JoinFireBrigadeRequest</a>
                            </li>
                            <li class="link">
                                <a href="classes/License.html" data-type="entity-link" >License</a>
                            </li>
                            <li class="link">
                                <a href="classes/LoginUserDto.html" data-type="entity-link" >LoginUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/Message.html" data-type="entity-link" >Message</a>
                            </li>
                            <li class="link">
                                <a href="classes/NormalChat.html" data-type="entity-link" >NormalChat</a>
                            </li>
                            <li class="link">
                                <a href="classes/OverviewDeploymentsListItem.html" data-type="entity-link" >OverviewDeploymentsListItem</a>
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
                                <a href="classes/SetUserFireBrigadeDto.html" data-type="entity-link" >SetUserFireBrigadeDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/User.html" data-type="entity-link" >User</a>
                            </li>
                            <li class="link">
                                <a href="classes/Vehicle.html" data-type="entity-link" >Vehicle</a>
                            </li>
                            <li class="link">
                                <a href="classes/VehicleEquipment.html" data-type="entity-link" >VehicleEquipment</a>
                            </li>
                            <li class="link">
                                <a href="classes/VehicleEquipment-1.html" data-type="entity-link" >VehicleEquipment</a>
                            </li>
                            <li class="link">
                                <a href="classes/VehiclePicture.html" data-type="entity-link" >VehiclePicture</a>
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
                                    <a href="injectables/ChatService.html" data-type="entity-link" >ChatService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/MarkerProperties.html" data-type="entity-link" >MarkerProperties</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/MemberListItem.html" data-type="entity-link" >MemberListItem</a>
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
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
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