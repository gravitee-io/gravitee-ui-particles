## [18.0.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v18.0.2...v18.0.3) (2026-12-23)


### Bug Fixes

* **policy-studio:** let MCP flows select any method and offer fail on flow mismatch ([#566](https://github.com/gravitee-io/gravitee-ui-particles/issues/566)) ([1115d47](https://github.com/gravitee-io/gravitee-ui-particles/commit/1115d47c17442ac390d35eb3a90be397d8f1314a))

## [18.0.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v18.0.1...v18.0.2) (2026-10-29)


### Bug Fixes

* **policy-studio:** hide the message condition for policies that declare they cannot honour it ([#562](https://github.com/gravitee-io/gravitee-ui-particles/issues/562)) ([c3b9b99](https://github.com/gravitee-io/gravitee-ui-particles/commit/c3b9b99f976696d13a0bdef48b249433de27abbb))

## [18.0.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v18.0.0...v18.0.1) (2026-09-25)


### Bug Fixes

* **gio-form-tags-input:** repaint when the control is enabled back ([d1ffed4](https://github.com/gravitee-io/gravitee-ui-particles/commit/d1ffed45cc864eb5b9fae5ef88d6901c96d90937))

# [18.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.9.1...v18.0.0) (2026-09-14)


* feat(gio-asciidoctor)!: move to @asciidoctor/core 4 ([4379ce5](https://github.com/gravitee-io/gravitee-ui-particles/commit/4379ce560ca3a80945db2d54550e7a3b2d31fb96))


### Bug Fixes

* **gio-asciidoctor:** mark @asciidoctor/core, not asciidoctor, as the optional peer ([f5f625c](https://github.com/gravitee-io/gravitee-ui-particles/commit/f5f625ca4286775b7b5d432d3deda094fc2bcf3c))
* **gio-monaco-editor:** format without waiting on a fixed delay ([5f4fcdc](https://github.com/gravitee-io/gravitee-ui-particles/commit/5f4fcdc1cf6f6a4080eea4cdf81efbcac34ad6c0))


### Features

* **gio-form-json-schema:** accept [@ngx-formly](https://github.com/ngx-formly) 7 and 8 ([c9bf5fa](https://github.com/gravitee-io/gravitee-ui-particles/commit/c9bf5fa75e4f1decc3c16919075886e85309e3cc))


### BREAKING CHANGES

* Needs @asciidoctor/core ^4.0.0. Its API is now made of module level functions and
converting is asynchronous, so GioAsciidoctorService.load() emits the module itself and its
convert() returns a promise. window._gioAsciidoctor now holds the pending import rather than the
module. Bundlers also need the browser-only code paths of @asciidoctor/core let through, and Jest
cannot load it at all under jsdom — import GioAsciidoctorTestingModule in a test bed, and see the
component README.

https://gravitee.atlassian.net/browse/BX-401

## [17.9.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.9.0...v17.9.1) (2026-08-04)


### Bug Fixes

* update license expiry contact-us url ([530fb72](https://github.com/gravitee-io/gravitee-ui-particles/commit/530fb7251ba22911999b92eb5bf6935e3ab0158d))

# [17.9.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.8.0...v17.9.0) (2026-05-25)


### Features

* **mcp-studio:** added new api type ([e86ee86](https://github.com/gravitee-io/gravitee-ui-particles/commit/e86ee86eaa319c66a78cc7ef14392ddbec4c191f))

# [17.8.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.7.5...v17.8.0) (2026-05-04)


### Features

* **form-json-schema:** support relative paths in displayIf/disableIf ([2960627](https://github.com/gravitee-io/gravitee-ui-particles/commit/296062735b6d04a9ad98e6390e41d497f0b357e7))

## [17.7.5](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.7.4...v17.7.5) (2026-04-15)


### Bug Fixes

* **policy-studio:** hide entrypoint connect phase for plan flows ([e48f6ab](https://github.com/gravitee-io/gravitee-ui-particles/commit/e48f6aba33cce2408623b276b8d6cc2ee94cb206))

## [17.7.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.7.3...v17.7.4) (2026-03-31)


### Bug Fixes

* change license dialog button to min-width ([64bbaab](https://github.com/gravitee-io/gravitee-ui-particles/commit/64bbaabd6f59ed03f6104e40987d16fc41d8c18a))

## [17.7.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.7.2...v17.7.3) (2026-03-25)


### Bug Fixes

* prevent data loss in endpoint configuration toggle ([744bfee](https://github.com/gravitee-io/gravitee-ui-particles/commit/744bfeee0a130a91d62f354cf8119a7b63addb49))

## [17.7.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.7.1...v17.7.2) (2026-03-24)


### Bug Fixes

* **policy-studio:** deduplicate entrypoints and endpoints info by type ([9340749](https://github.com/gravitee-io/gravitee-ui-particles/commit/9340749ee2adc6b9dab21ffc504a98426a30b68e))

## [17.7.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.7.0...v17.7.1) (2026-03-11)


### Bug Fixes

* **cron:** show accurate description for step values that don't evenly divide the range ([1e70efd](https://github.com/gravitee-io/gravitee-ui-particles/commit/1e70efdda02923dbf9d57aaf1553c3204488b535))

# [17.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.6.1...v17.7.0) (2026-03-04)


### Features

* **button:** add icon right and tooltip support to gio-menu-items component ([ef45baf](https://github.com/gravitee-io/gravitee-ui-particles/commit/ef45bafb985cea3a461fdecaa73c81c356b17d13))

## [17.6.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.6.0...v17.6.1) (2026-02-27)


### Bug Fixes

* show entrypoint connect phase above interact for native Kafka APIs ([1d2b150](https://github.com/gravitee-io/gravitee-ui-particles/commit/1d2b15002d4ceb7ed5b26791f3b7ffb7148e5ce9))

# [17.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.5.0...v17.6.0) (2026-02-23)


### Features

* enhance schema processing to recursively handle all nested objects and arrays ([f47f463](https://github.com/gravitee-io/gravitee-ui-particles/commit/f47f4634840e4f5a3c14e3def8dbfdc2abe5b1c3))

# [17.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.4.0...v17.5.0) (2026-02-23)


### Features

* enhance GioJsonSchema with support for inline gioConfig on $ref definitions ([d048f4d](https://github.com/gravitee-io/gravitee-ui-particles/commit/d048f4d866b5c93104eae9f7701886a11f22cdb3))

# [17.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.3.0...v17.4.0) (2026-02-17)


### Features

* **policy-studio:** add A2A_PROXY flow support in policy studio ([bafa8bb](https://github.com/gravitee-io/gravitee-ui-particles/commit/bafa8bbf7eba4e4938eb51ebbd141bbd52a931ff))

# [17.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.2.0...v17.3.0) (2026-02-06)


### Features

* add entrypoint connect phase for native apis ([17a96d7](https://github.com/gravitee-io/gravitee-ui-particles/commit/17a96d7216b8bb8c6c654d1c2c123dbf87477e7e))

# [17.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.1.0...v17.2.0) (2026-02-04)


### Features

* **button:** add action-menu component ([a6f2ce6](https://github.com/gravitee-io/gravitee-ui-particles/commit/a6f2ce6a38304ba821a73260340de02597dbf15d))

# [17.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v17.0.0...v17.1.0) (2026-02-02)


### Features

* **side-nav:** add menu-items component in sidenav ([8204d48](https://github.com/gravitee-io/gravitee-ui-particles/commit/8204d48ae0a51a783d818ae683dc627e25ae8f29))

# [17.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.4.0...v17.0.0) (2026-01-26)


### Bug Fixes

* propagate value attr when creating gio form selection inline by for loop ([e0f77c5](https://github.com/gravitee-io/gravitee-ui-particles/commit/e0f77c55f3cfeaf426941a0d00fef35b4532df72))


### BREAKING CHANGES

* public attributes of the gio-form-selection-inline have changed

# [16.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.3.0...v16.4.0) (2026-01-13)


### Features

* improve PS entrypoint / endpoint UI ([89fc779](https://github.com/gravitee-io/gravitee-ui-particles/commit/89fc77920a661112bc1fe0ae9aa4ad7490afd612))

# [16.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.2.5...v16.3.0) (2025-12-18)


### Features

* add A2A_PROXY API type ([d6d8d1d](https://github.com/gravitee-io/gravitee-ui-particles/commit/d6d8d1d610a50fca6d319d6eb77d75ae5b3e3785))

## [16.2.5](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.2.4...v16.2.5) (2025-12-02)


### Bug Fixes

* invalidate mcp methods in cache ([5c3e17c](https://github.com/gravitee-io/gravitee-ui-particles/commit/5c3e17c6da32d0cc8b5693b667ce79630c5004b5))

## [16.2.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.2.3...v16.2.4) (2025-11-17)


### Bug Fixes

* add el to GioJsonSchema ([1c0f287](https://github.com/gravitee-io/gravitee-ui-particles/commit/1c0f28768228144b3b64300ca1747ffbce5f487f))
* make the group label bold so it looks nicer ([44ab66d](https://github.com/gravitee-io/gravitee-ui-particles/commit/44ab66d078521b945cec2ca1f7c1a2babeb75c8b))
* move MCP completion/complete method to Lifecycle Methods ([0f1a534](https://github.com/gravitee-io/gravitee-ui-particles/commit/0f1a534e92c0825e6a984599aabc37c81dbb066f))

## [16.2.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.2.2...v16.2.3) (2025-11-13)


### Bug Fixes

* ui changes to make model name unique ([8e01fcd](https://github.com/gravitee-io/gravitee-ui-particles/commit/8e01fcdcf8f2883f489c09b72a0e78a2a38e2c11))

## [16.2.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.2.1...v16.2.2) (2025-11-07)


### Bug Fixes

* rename ApiProtocolType HTTP_LLM_PROXY to LLM_PROXY ([49303be](https://github.com/gravitee-io/gravitee-ui-particles/commit/49303be9a37b4e837b67addf8ce9f753a40fa5eb))
* rename ApiProtocolType HTTP_MCP_PROXY to MCP_PROXY ([329123f](https://github.com/gravitee-io/gravitee-ui-particles/commit/329123f2c2c9b96e8255df6067e0faaa0a0000e4))

## [16.2.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.2.0...v16.2.1) (2025-10-30)


### Bug Fixes

* add export of oem-theme.service without stories stuff ([6a07d79](https://github.com/gravitee-io/gravitee-ui-particles/commit/6a07d796db60f823c694f0726d2d2a67655f03ff))

# [16.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.1.0...v16.2.0) (2025-10-29)


### Features

* adapt ui for llm ([7fedb44](https://github.com/gravitee-io/gravitee-ui-particles/commit/7fedb443c33357cc4ac0432335b683dfd3c2b8d6))

# [16.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.0.1...v16.1.0) (2025-10-27)


### Bug Fixes

* focus on the input if the click is on the label ([c01ef5d](https://github.com/gravitee-io/gravitee-ui-particles/commit/c01ef5d3c1948f9e1e7eb50678e47e6b649aff9c))


### Features

* allow the autocomplete list to have groups ([3391380](https://github.com/gravitee-io/gravitee-ui-particles/commit/3391380bc2dcf642056b5822c5ea38b91debccc2))
* make PS support MCP Proxy api ([6cbf3ce](https://github.com/gravitee-io/gravitee-ui-particles/commit/6cbf3cea7fb01dd1e890c8bee59212c915988594))

## [16.0.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v16.0.0...v16.0.1) (2025-10-23)


### Bug Fixes

* update gio-card-selection-harness to fallback on ng-reflect attributes ([1564949](https://github.com/gravitee-io/gravitee-ui-particles/commit/15649492ca4afeedd83874cbfeff01fd347de85a))

# [16.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.13.0...v16.0.0) (2025-10-22)


### chore

* bump angular material to v20 ([d8b1887](https://github.com/gravitee-io/gravitee-ui-particles/commit/d8b18874a750c29dcd9d923f770074e95b53f863))


### BREAKING CHANGES

* Needs angular & material v20.

# [15.13.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.12.0...v15.13.0) (2025-10-06)


### Features

* add LLM_PROXY and MCP_PROXY API type ([b68987e](https://github.com/gravitee-io/gravitee-ui-particles/commit/b68987e51740bd5f801c9ef7176ceb730ec6dedb))

# [15.12.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.11.2...v15.12.0) (2025-09-29)


### Features

* test implementation of el generation feedback ([e0e9750](https://github.com/gravitee-io/gravitee-ui-particles/commit/e0e97502f0a41c7e6c1eaa33587d16e06b04f415))

## [15.11.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.11.1...v15.11.2) (2025-09-24)


### Bug Fixes

* **console-ui:** resize images in application dropdown for consistent alignment ([2b85188](https://github.com/gravitee-io/gravitee-ui-particles/commit/2b85188e0c121b02e66f40c5c6a786572c220222))

## [15.11.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.11.0...v15.11.1) (2025-09-23)


### Bug Fixes

* **el-assistant:** ensure to wrap the result of prompt ([469c867](https://github.com/gravitee-io/gravitee-ui-particles/commit/469c8677240112dd01f926b324dd28d952d149ea))

# [15.11.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.10.3...v15.11.0) (2025-09-22)


### Features

* add gcp icon ([d737c2b](https://github.com/gravitee-io/gravitee-ui-particles/commit/d737c2b035acfef463a2b1191bdd5c080f4ebc56))

## [15.10.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.10.2...v15.10.3) (2025-09-19)


### Bug Fixes

* el assistant validation form ([73bf501](https://github.com/gravitee-io/gravitee-ui-particles/commit/73bf50151052136916f3f4b30e3acf3d4d1a9d2a))

## [15.10.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.10.1...v15.10.2) (2025-09-12)


### Bug Fixes

* fix el assistant in policy condition ([8ffd486](https://github.com/gravitee-io/gravitee-ui-particles/commit/8ffd4860d4e8d4d09415dab5a2a92782a09e04db))

## [15.10.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.10.0...v15.10.1) (2025-09-12)


### Bug Fixes

* clean up the component ([5374b95](https://github.com/gravitee-io/gravitee-ui-particles/commit/5374b95d2ac3092dbdd58d0956db9611c663097a))

# [15.10.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.9.0...v15.10.0) (2025-09-11)


### Features

* add el assistant on some el compatible field ([fee7683](https://github.com/gravitee-io/gravitee-ui-particles/commit/fee7683dc0080f03368ea9f6d0a38cad5c358683))
* add possibility to set EL assist to form-header ([f51d762](https://github.com/gravitee-io/gravitee-ui-particles/commit/f51d7623f5bdc09e43fbbf4a3d4a4d9f1a52644b))
* create gio-el-assistant to simplify usage of el prompt ([a21847a](https://github.com/gravitee-io/gravitee-ui-particles/commit/a21847a7f61c98d0bbde7d17190532733ab364f1))

# [15.9.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.8.1...v15.9.0) (2025-09-04)


### Features

* emit event on tag clicked in gio-form-tags-input ([26435d3](https://github.com/gravitee-io/gravitee-ui-particles/commit/26435d3df1b70ed485924a390956ece34064c784))

## [15.8.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.8.0...v15.8.1) (2025-09-01)


### Bug Fixes

* allow monaco to format content even when is readonly ([f23f2b7](https://github.com/gravitee-io/gravitee-ui-particles/commit/f23f2b78fe21cc6652ad396adb851008a1d1e7d3))

# [15.8.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.7.2...v15.8.0) (2025-08-29)


### Features

* make the el helper as optin ([d2c0493](https://github.com/gravitee-io/gravitee-ui-particles/commit/d2c0493388fa9337a3cf31420edab95a228226f6))

## [15.7.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.7.1...v15.7.2) (2025-08-28)


### Bug Fixes

* disable save button after save ([23a5999](https://github.com/gravitee-io/gravitee-ui-particles/commit/23a59998b8eb08b2559264788296a4a7e740ce47))

## [15.7.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.7.0...v15.7.1) (2025-08-26)


### Bug Fixes

* missing setter in GioElService ([2b52644](https://github.com/gravitee-io/gravitee-ui-particles/commit/2b5264490910aa106c34ec52024ce853aa693adc))

# [15.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.6.0...v15.7.0) (2025-08-26)


### Bug Fixes

* make monaco editor readonly even when we don't use a formControl ([b3ad88b](https://github.com/gravitee-io/gravitee-ui-particles/commit/b3ad88be9190650939768b8770210103e8751f4d))


### Features

* add monaco editor copy to clipboard component and story ([b49c256](https://github.com/gravitee-io/gravitee-ui-particles/commit/b49c25609f4f7fbd1148b7add6139da61c9f806d))

# [15.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.5.0...v15.6.0) (2025-08-25)


### Features

* add EL helper wrapper component and integrate EL support in form schemas ([87c7e56](https://github.com/gravitee-io/gravitee-ui-particles/commit/87c7e56986d73f3951b335842bf11a50552d7330))
* create a new popover component ([2cc1b7b](https://github.com/gravitee-io/gravitee-ui-particles/commit/2cc1b7b55ebdd11e7d4ffdf109738add30584dc7))
* create the prompt EL component ([039437a](https://github.com/gravitee-io/gravitee-ui-particles/commit/039437ae0cda919e42c30483b1c7f32ff3ddfa0b))

# [15.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.4.1...v15.5.0) (2025-08-08)


### Features

* add flow and plan index to URL and preserve selected flow after save ([09bfb53](https://github.com/gravitee-io/gravitee-ui-particles/commit/09bfb53d645fa0faf8d5a62d853917c95f9606c3))

## [15.4.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.4.0...v15.4.1) (2025-08-05)


### Bug Fixes

* make nested gio config disabled fields visible ([15f2abb](https://github.com/gravitee-io/gravitee-ui-particles/commit/15f2abbdc8b4e6290a49b69558be73abfc9ef7d6))

# [15.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.3.0...v15.4.0) (2025-07-29)


### Features

* search flows in policy studio ([0c25728](https://github.com/gravitee-io/gravitee-ui-particles/commit/0c257283be641fc83874243c1989c37a85033663))

# [15.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.2.1...v15.3.0) (2025-07-22)


### Features

* ps - allow search by policy description ([3f42e4d](https://github.com/gravitee-io/gravitee-ui-particles/commit/3f42e4d3af874a8c3c56f2bd110712b725386759))
* ps - improve visual hierarchy to distinguish between plans & flows ([cfb3ce4](https://github.com/gravitee-io/gravitee-ui-particles/commit/cfb3ce44b6749873b73af8a2809a86791bb12400))
* ps - move "Go back" btn with dialog title ([ec0c09a](https://github.com/gravitee-io/gravitee-ui-particles/commit/ec0c09a45fd31ee9460ed97f35636e6774af2cb1))

## [15.2.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.2.0...v15.2.1) (2025-07-18)


### Bug Fixes

* avoid avatar overflow with wide ([6869a7f](https://github.com/gravitee-io/gravitee-ui-particles/commit/6869a7f16b7c0fc2367e0041c6896dcc0cda3b1a))

# [15.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.1.0...v15.2.0) (2025-06-17)


### Bug Fixes

* darken icon separator in breadcrumb ([6f02533](https://github.com/gravitee-io/gravitee-ui-particles/commit/6f025335d255da4fc29b83d3dd091fe9232add05))


### Features

* add hover state for primary gradient buttons ([ed4eefd](https://github.com/gravitee-io/gravitee-ui-particles/commit/ed4eefd08b878286a26760fce0f9ad22c44ea61b))

# [15.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v15.0.0...v15.1.0) (2025-06-12)


### Features

* handle multiple policy documentation types ([eadff6c](https://github.com/gravitee-io/gravitee-ui-particles/commit/eadff6c6139d3ee88110450b53c80ae0766c8233))

# [15.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v14.2.1...v15.0.0) (2025-05-15)


* feat!: update palettes and components with new theme ([697bd2e](https://github.com/gravitee-io/gravitee-ui-particles/commit/697bd2ea980121ac0c215b10584d14f77097ebcb))
* feat!: replace gravitee logo in stories and icons ([706d34e](https://github.com/gravitee-io/gravitee-ui-particles/commit/706d34ebf5539a663571667246fda1b4b7e3b947))
* feat!: update fonts to kanit and manrope ([a265209](https://github.com/gravitee-io/gravitee-ui-particles/commit/a265209798f54ff959f904477cd70dbaac5d7e3a))


### Features

* handle when menu item titles are long ([2b95e8e](https://github.com/gravitee-io/gravitee-ui-particles/commit/2b95e8e3dc0fb01833a379e99a462c627927a34a))


### BREAKING CHANGES

* Palettes and component styling updated.
* Gravitee logo updated
* Golos UI font has been replaced with Kanit + Manrope

## [14.2.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v14.2.0...v14.2.1) (2025-05-07)


### Bug Fixes

* do not show enabled flows created by GKO as disabled in the console ([4766817](https://github.com/gravitee-io/gravitee-ui-particles/commit/476681785b8f497e5ed07d7e81919357c4ad2a3d))

# [14.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v14.1.5...v14.2.0) (2025-05-05)


### Features

* add new icons ([836cb6a](https://github.com/gravitee-io/gravitee-ui-particles/commit/836cb6ac1a669ed80333130d7d8377c8570783a4))

## [14.1.5](https://github.com/gravitee-io/gravitee-ui-particles/compare/v14.1.4...v14.1.5) (2025-04-17)


### Bug Fixes

* monaco editor with cypress ([5bfe7d0](https://github.com/gravitee-io/gravitee-ui-particles/commit/5bfe7d073ccbbf1d38981ed11de4d7624566f31b))

## [14.1.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v14.1.3...v14.1.4) (2025-04-15)


### Bug Fixes

* keep ui type map as first field config transformation to construct tree correctly ([0427005](https://github.com/gravitee-io/gravitee-ui-particles/commit/0427005a960111da5bc4e5f4f3fcb184768bb293))

## [14.1.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v14.1.2...v14.1.3) (2025-04-15)


### Bug Fixes

* storybook with GioMonacoEditor ([550d801](https://github.com/gravitee-io/gravitee-ui-particles/commit/550d80140d587875824e4bda446d71e6560a5387))

## [14.1.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v14.1.1...v14.1.2) (2025-04-11)


### Bug Fixes

* ps - remove id of duplicated flow ([3bd82d1](https://github.com/gravitee-io/gravitee-ui-particles/commit/3bd82d17dd07f58acf609774e596aff183b9674f))

## [14.1.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v14.1.0...v14.1.1) (2025-04-11)


### Bug Fixes

* fix display of gio-button-toggle-group component with only icons ([0bcb5a8](https://github.com/gravitee-io/gravitee-ui-particles/commit/0bcb5a81a6370a8026643db8cf8db38729e5daa0))

# [14.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v14.0.0...v14.1.0) (2025-04-11)


### Bug Fixes

* issue with monaco editor and custom base path ([a05f222](https://github.com/gravitee-io/gravitee-ui-particles/commit/a05f222e6d23fe2bfdc377472914de7caba09f74))
* make duplicate only work ([c6a7f7d](https://github.com/gravitee-io/gravitee-ui-particles/commit/c6a7f7d5020bbb53704701bd1ef0dcca53018720))


### Features

* add override for default mat-card-title typography ([3f5314c](https://github.com/gravitee-io/gravitee-ui-particles/commit/3f5314c6bcce5649521698845e516763a151fcb6))

# [14.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.12.0...v14.0.0) (2025-04-03)


### Features

* migrate angular and material to 19 ([d0ce31a](https://github.com/gravitee-io/gravitee-ui-particles/commit/d0ce31a7b53d3828e2b5656a56492cdf9981e687))


### BREAKING CHANGES

* Needs angular & material ^19.0.0. Generic CSS classes `mat-elevation-z#` removed.

# [13.12.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.11.0...v13.12.0) (2025-03-11)


### Features

* ps - add duplicate and move action to step menu ([3b0f848](https://github.com/gravitee-io/gravitee-ui-particles/commit/3b0f8480cbf39b37e95328700554c4bbf1f16fd9))
* ps - various improvement for the UI, mainly on disabled state ([c698855](https://github.com/gravitee-io/gravitee-ui-particles/commit/c6988557edddf78a11d32bc81fb13d337986bde9))

# [13.11.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.10.2...v13.11.0) (2025-03-07)


### Features

* allow users to hide policy configuration according to the api type ([4902a70](https://github.com/gravitee-io/gravitee-ui-particles/commit/4902a7062d0fef49565be87b4b9543ef09a4b68c))

## [13.10.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.10.1...v13.10.2) (2025-03-06)


### Bug Fixes

* new EL icon color ([74cc570](https://github.com/gravitee-io/gravitee-ui-particles/commit/74cc5700f54b33293f97ad23cf5422c944826151))

## [13.10.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.10.0...v13.10.1) (2025-03-06)


### Bug Fixes

* new EL icon scale ([cb7393c](https://github.com/gravitee-io/gravitee-ui-particles/commit/cb7393ce2229c2c56545615c5942afe8af006f7e))

# [13.10.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.9.2...v13.10.0) (2025-03-06)


### Features

* add new EL icon ([db28f90](https://github.com/gravitee-io/gravitee-ui-particles/commit/db28f90d32795249d49f3ac2d19666884c07bb6a))

## [13.9.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.9.1...v13.9.2) (2025-03-05)


### Bug Fixes

* make monaco editor work with new angular version ([2b05293](https://github.com/gravitee-io/gravitee-ui-particles/commit/2b05293956a8a7992279145030aadc0b9e1b7ac4))

## [13.9.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.9.0...v13.9.1) (2025-01-09)


### Bug Fixes

* **gio-form-json-schema:** validation message for exclusive min and max ([ff61e1a](https://github.com/gravitee-io/gravitee-ui-particles/commit/ff61e1aa94b9c325e41e6d0a50614d9bce2c4aa4))

# [13.9.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.8.1...v13.9.0) (2025-01-03)


### Bug Fixes

* error when drag and drop plan between groups ([82b8baf](https://github.com/gravitee-io/gravitee-ui-particles/commit/82b8baf72d6bd0f7e951a89629b20b7cdf032954))


### Features

* add uiBorder to allow to disable json-schema object border ([5c44d0b](https://github.com/gravitee-io/gravitee-ui-particles/commit/5c44d0b0afc9c8c7e8a7d0262c5b0392bb2e14b9))
* remove the label of the oneOf fields to avoid to display it twice ([515bb2c](https://github.com/gravitee-io/gravitee-ui-particles/commit/515bb2c53293b4f793e5dc105aba30da2b58da99))

## [13.8.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.8.0...v13.8.1) (2024-12-17)


### Bug Fixes

* remove isNativeKafka logic from license service ([0268493](https://github.com/gravitee-io/gravitee-ui-particles/commit/02684934adfdc5b76314d74971cd83a9bc974aca))

# [13.8.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.7.1...v13.8.0) (2024-12-16)


### Features

* evaluate if license is native kafka ([849430e](https://github.com/gravitee-io/gravitee-ui-particles/commit/849430e0616c8cadb8fb96d31f64a3645e415499))

## [13.7.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.7.0...v13.7.1) (2024-12-11)


### Bug Fixes

* use right start end connector with native api ([ff36e76](https://github.com/gravitee-io/gravitee-ui-particles/commit/ff36e762c141eda7b4c8019fb0f48714fbc2fc28))

# [13.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.6.0...v13.7.0) (2024-12-04)


### Features

* ps - support native api ([5140735](https://github.com/gravitee-io/gravitee-ui-particles/commit/51407354eb45e86225303179b756edb0738e8372))

# [13.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.5.3...v13.6.0) (2024-11-06)


### Features

* add css for tree ([59c8890](https://github.com/gravitee-io/gravitee-ui-particles/commit/59c889067bfa1afa55cd7a4cd31594856faebb97))
* add support of Map & MultiMap java capacity ([45fb355](https://github.com/gravitee-io/gravitee-ui-particles/commit/45fb3556e85b04b094e5c08c5275014d3ea32a9c))
* el - add el field with Map an MultiMap option ([c6d48b6](https://github.com/gravitee-io/gravitee-ui-particles/commit/c6d48b64f5f847837880da228b233eabe179d51f))
* el - improve autocomplete to help to user ([ce5e909](https://github.com/gravitee-io/gravitee-ui-particles/commit/ce5e9094d337bdcde4cea9c0cbbd3a347bf5b66b))
* small scss improvement ([2c5d92d](https://github.com/gravitee-io/gravitee-ui-particles/commit/2c5d92d44696dcb0b20a6d838bf32f3df9a7ded2))

## [13.5.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.5.2...v13.5.3) (2024-10-24)


### Bug Fixes

* corrects a spelling error ([b7ff6e5](https://github.com/gravitee-io/gravitee-ui-particles/commit/b7ff6e54085b95522859a110adf81ce85edc3760))

## [13.5.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.5.1...v13.5.2) (2024-10-18)


### Bug Fixes

* ps - fix error with ngOnChanges + flowPhase ([7547c32](https://github.com/gravitee-io/gravitee-ui-particles/commit/7547c327aec6d72ad5f028f8c3006e09e7820c66))

## [13.5.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.5.0...v13.5.1) (2024-10-18)


### Bug Fixes

* ps - remove required for executionPhase and flowPhase ([2c6923c](https://github.com/gravitee-io/gravitee-ui-particles/commit/2c6923ce483553a3fe8b2e4389b81583b792998a))

# [13.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.4.0...v13.5.0) (2024-10-18)


### Features

* ps - rework executionPhase & policy to use FlowPhase ([9eab2b8](https://github.com/gravitee-io/gravitee-ui-particles/commit/9eab2b8deb7f7d36078305c86c935106558b2e58))

# [13.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.3.1...v13.4.0) (2024-10-14)


### Features

* add singleLineMode display option ([5212256](https://github.com/gravitee-io/gravitee-ui-particles/commit/5212256204cf501b98a8b25bbff16400a2f7d6ca))
* improve EL builder from ConditionGroup ([8734118](https://github.com/gravitee-io/gravitee-ui-particles/commit/87341183e7ac4168cb378e70bb7ad5811bced654))
* init el editor helper directive + dialog ([51c52c4](https://github.com/gravitee-io/gravitee-ui-particles/commit/51c52c4a5fdc5b8bee613617d443caf96d0f3bb8))
* init gio-el-editor-input to configure monaco editor for EL ([4aa8a6d](https://github.com/gravitee-io/gravitee-ui-particles/commit/4aa8a6dc9d2099fa720f6719ee20530e90482323))

## [13.3.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.3.0...v13.3.1) (2024-10-09)


### Bug Fixes

* avoid error when user clear editor value ([88d0c74](https://github.com/gravitee-io/gravitee-ui-particles/commit/88d0c748acf83c807b086efb3038c18f21d201bd))

# [13.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.2.0...v13.3.0) (2024-10-07)


### Features

* init new gio-el-editor to build EL with UI ([6ca4fe5](https://github.com/gravitee-io/gravitee-ui-particles/commit/6ca4fe5ac6642b9715b8020b725eb6c853e76143))

# [13.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.1.6...v13.2.0) (2024-09-27)


### Features

* ps - add drag & drop to order flow ([c8070fc](https://github.com/gravitee-io/gravitee-ui-particles/commit/c8070fc8ffc9760770fc0048d99d8f5a303f0326))
* ps - allow to disable/enable a flow ([0fb21c5](https://github.com/gravitee-io/gravitee-ui-particles/commit/0fb21c515e27a460c9e20ca1944c90a3b7609436))
* ps - impl more options into flow menu ([8e37a68](https://github.com/gravitee-io/gravitee-ui-particles/commit/8e37a68bbd8c64ba7924fb7358aca32887d301b6))

## [13.1.6](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.1.5...v13.1.6) (2024-09-19)


### Bug Fixes

* error ExpressionChangedAfterItHasBeenCheckedError on console ([13d2b63](https://github.com/gravitee-io/gravitee-ui-particles/commit/13d2b6339856dc161c23e92102d943a176bfa236))

## [13.1.5](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.1.4...v13.1.5) (2024-09-19)


### Bug Fixes

* when the menu is invisible, there's no need to give it a height ([efeef58](https://github.com/gravitee-io/gravitee-ui-particles/commit/efeef58b7efbfa546e6682f7f6ebf248b6c5d065))

## [13.1.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.1.3...v13.1.4) (2024-09-12)


### Bug Fixes

* ps - simple UI improvement for SPG ([d854723](https://github.com/gravitee-io/gravitee-ui-particles/commit/d854723212cd0287984f1ffd6a20264242641197))

## [13.1.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.1.2...v13.1.3) (2024-09-09)


### Bug Fixes

* ps - display ALL if httpSelector.methods is undefined ([dddaf0e](https://github.com/gravitee-io/gravitee-ui-particles/commit/dddaf0e33938c60e90f35f44db98fa3bc399e0c8))

## [13.1.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.1.1...v13.1.2) (2024-09-04)


### Bug Fixes

* added messageCondition field to step editor in PS ([09ce80d](https://github.com/gravitee-io/gravitee-ui-particles/commit/09ce80d4c15669e60a0e52409cb15f4b49430e48))

## [13.1.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.1.0...v13.1.1) (2024-09-02)


### Bug Fixes

* moved start/end connectors in group policy studio from function to field ([b00d80c](https://github.com/gravitee-io/gravitee-ui-particles/commit/b00d80c4baed474044e0d6ebb53259a47067c8e0))

# [13.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v13.0.0...v13.1.0) (2024-08-27)


### Bug Fixes

* round corners of gio-table-light ([736255e](https://github.com/gravitee-io/gravitee-ui-particles/commit/736255e6ce69e87cc558836016e1db4c047d77f0))


### Features

* add top-bar icon ([e9f1ec1](https://github.com/gravitee-io/gravitee-ui-particles/commit/e9f1ec1d32a5f60a764efb6bceb5f66d19e055a4))

# [13.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.22.2...v13.0.0) (2024-08-20)


### Bug Fixes

* fix ui next to angular material update ([6018fef](https://github.com/gravitee-io/gravitee-ui-particles/commit/6018fefabe708a3b0e8be917cf980e0b3143dd96))


### chore

* update to angular material 18 ([9a8e30d](https://github.com/gravitee-io/gravitee-ui-particles/commit/9a8e30d46c567b285d1b0472c7ccd30f2edbc34b))


### BREAKING CHANGES

* Needs angular & angular material ^18.0.0

## [12.22.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.22.1...v12.22.2) (2024-08-19)


### Bug Fixes

* add missing ChangeDetectionStrategy import ([6206be4](https://github.com/gravitee-io/gravitee-ui-particles/commit/6206be4973c7a08a17fe15185076bdddf8932dc5))
* improve css fore some use case ([47b5528](https://github.com/gravitee-io/gravitee-ui-particles/commit/47b552811ab316cd3160e181d2b14e5f23d38cfd))

## [12.22.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.22.0...v12.22.1) (2024-08-14)


### Bug Fixes

* policy-studio - fix a display problem by forcing Angular to instantiate components for each ([a3a50b0](https://github.com/gravitee-io/gravitee-ui-particles/commit/a3a50b05c00259978a24e4c4f9d52a2b9c15709b))

# [12.22.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.21.1...v12.22.0) (2024-08-14)


### Features

* add optional autocomplete for form header table ([18d11ca](https://github.com/gravitee-io/gravitee-ui-particles/commit/18d11cafc21f340729935b0afca8f1bec226cf61))

## [12.21.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.21.0...v12.21.1) (2024-08-14)


### Bug Fixes

* avoid double-clicking and disable the save/create button during lock time ([e1c2114](https://github.com/gravitee-io/gravitee-ui-particles/commit/e1c21148a68af86079426ac11751cf9130410b06))

# [12.21.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.20.0...v12.21.0) (2024-08-14)


### Features

* policy studio - add prerequisiteMessage for SPG ([4e488e1](https://github.com/gravitee-io/gravitee-ui-particles/commit/4e488e15c653953a2d828a76505c2bfc8f4e717c))

# [12.20.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.19.0...v12.20.0) (2024-08-13)


### Features

* add an option `disableCancel` to allow ConfirmDialog to be used just to notify ([7d918c2](https://github.com/gravitee-io/gravitee-ui-particles/commit/7d918c29ceb340178dd0f2c14b18684beb2820ea))
* add readOnly input for Policy Group Studio ([ff00b3b](https://github.com/gravitee-io/gravitee-ui-particles/commit/ff00b3b63fc2212fa1fa19adfc1e80a908106738))
* handle the case when policy or SPG is not found ([429e7ae](https://github.com/gravitee-io/gravitee-ui-particles/commit/429e7aed139fa4a59a477c3e799e6ef4a0937d0d))

# [12.19.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.18.0...v12.19.0) (2024-08-07)


### Bug Fixes

* fix app name text overflow under API Plan Subscriptions ([ab07d9e](https://github.com/gravitee-io/gravitee-ui-particles/commit/ab07d9e800756c461f955f35103188e8352daaed))
* spg studio - make sure policies input is an array ([deb8053](https://github.com/gravitee-io/gravitee-ui-particles/commit/deb80532729c35d647693e3af7f7329e915587d1))


### Features

* ps - allow to add steps with Shared Policy Groups ([241938e](https://github.com/gravitee-io/gravitee-ui-particles/commit/241938e629ad6ebc34bbd40c50fd37ef73bb69d2))

# [12.18.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.17.0...v12.18.0) (2024-08-02)


### Bug Fixes

* avoid temporary error in console on init sometime ([62412da](https://github.com/gravitee-io/gravitee-ui-particles/commit/62412dac6c76f383a6a9092e7089a7e6ffc7fe46))


### Features

* add auto-format & autodetect json on init for Monaco editor ([72d2c2e](https://github.com/gravitee-io/gravitee-ui-particles/commit/72d2c2e7a5ca9d917b844148cfc145238659d9a9))

# [12.17.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.16.0...v12.17.0) (2024-07-19)


### Features

* add developer portal to gio top bar ([ee5d917](https://github.com/gravitee-io/gravitee-ui-particles/commit/ee5d917902e8b8f6071627523c96edb1ecaea059))

# [12.16.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.15.1...v12.16.0) (2024-07-18)


### Bug Fixes

* make all export ts type public for gio-environment-flow-studio ([8d3b5b1](https://github.com/gravitee-io/gravitee-ui-particles/commit/8d3b5b1b89c9d4f6319c31b764fa36476b312cb7))
* make edit step menu work with policy group studio ([ad4aa53](https://github.com/gravitee-io/gravitee-ui-particles/commit/ad4aa53f763cd4f77c51bc3df5b89e15e302ca05))


### Features

* add policyGroup input like output ([80512da](https://github.com/gravitee-io/gravitee-ui-particles/commit/80512da498d97322f62f230aab90a53d6f9678c4))

## [12.15.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.15.0...v12.15.1) (2024-07-17)


### Bug Fixes

* make public GioEnvironmentFlowStudioComponent ([06da770](https://github.com/gravitee-io/gravitee-ui-particles/commit/06da7701fef23bf5560ba14ee9a4caf4abcd9053))

# [12.15.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.14.0...v12.15.0) (2024-07-16)


### Features

* add support of img for gio-form-selection-inline ([b04c334](https://github.com/gravitee-io/gravitee-ui-particles/commit/b04c334a216b1053158331673dd595b35d35c955))
* impl phase for relevant API Type & Execution Phase ([9ea9ecf](https://github.com/gravitee-io/gravitee-ui-particles/commit/9ea9ecf8f06cb2dcbd8dd4e28fe178cfb430b501))
* impl simple REQUEST phase for GioEnvironmentFlowStudioComponent ([1b74fda](https://github.com/gravitee-io/gravitee-ui-particles/commit/1b74fdabf775b8c01891e539aa358eae2abb1d6f))
* init empty environment-flow-studio component ([64f7c5d](https://github.com/gravitee-io/gravitee-ui-particles/commit/64f7c5da3971ced7f044ae2ec096d8065c248a4a))
* set ChangeDetectionStrategy.OnPush by default ([a341ace](https://github.com/gravitee-io/gravitee-ui-particles/commit/a341acea7807eadd9d33ca02237f91631a361f7b))

# [12.14.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.13.1...v12.14.0) (2024-07-12)


### Features

* **monaco-editor:** add CSS language ([71ea1f7](https://github.com/gravitee-io/gravitee-ui-particles/commit/71ea1f72d9691741e9a841770c1e2feed9093462))

## [12.13.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.13.0...v12.13.1) (2024-07-05)


### Bug Fixes

* do not compute FormlyField if no jsonSchema defined ([96f74cd](https://github.com/gravitee-io/gravitee-ui-particles/commit/96f74cdc163dcf469736c6171c40418a40951b4c))

# [12.13.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.12.0...v12.13.0) (2024-07-04)


### Bug Fixes

* json-schema better work with enum & monaco-editor ([05ee3d0](https://github.com/gravitee-io/gravitee-ui-particles/commit/05ee3d02d9de14269099c422b7f124ebd9b5a2f9))


### Features

* impl displayIf & disableIf for json-schema to hide UI field regarding value & external context ([61fb899](https://github.com/gravitee-io/gravitee-ui-particles/commit/61fb899c18775f8dad147414df6d6c67dd7c945f))
* studio - add executionPhase into policy json-schema context ([b40b39e](https://github.com/gravitee-io/gravitee-ui-particles/commit/b40b39eca4f70042d16e442d311e018983882719))

# [12.12.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.11.4...v12.12.0) (2024-07-02)


### Features

* send policy default values on init ([579d449](https://github.com/gravitee-io/gravitee-ui-particles/commit/579d44992fbd34195de7830aa0d10d5c26707179))

## [12.11.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.11.3...v12.11.4) (2024-06-26)


### Bug Fixes

* add pattern default error message ([a9667db](https://github.com/gravitee-io/gravitee-ui-particles/commit/a9667dbb1cad4fbe821ed2cdb753f505acf0e248))

## [12.11.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.11.2...v12.11.3) (2024-06-09)


### Bug Fixes

* improve form-file-picker with long file name ([456ede4](https://github.com/gravitee-io/gravitee-ui-particles/commit/456ede4863d85e56d5fa00be59ef7cb7b312f197))
* remove default fist left marring ([5624201](https://github.com/gravitee-io/gravitee-ui-particles/commit/5624201339fe9bb86a0fad391f805e4661f620c6))

## [12.11.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.11.1...v12.11.2) (2024-06-03)


### Bug Fixes

* schematics - improve the code to add Dialog suffix ([c17d651](https://github.com/gravitee-io/gravitee-ui-particles/commit/c17d6516b4d381c91caac2fa139c0ae1a2efcece))

## [12.11.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.11.0...v12.11.1) (2024-05-30)


### Bug Fixes

* rename to `window._gioAsciidoctor` to avoid conflict ([44a6344](https://github.com/gravitee-io/gravitee-ui-particles/commit/44a63444a1c993ccd209130b9330e533bc839f37))

# [12.11.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.10.0...v12.11.0) (2024-05-30)


### Features

* add schematics to generate a component to use with MatDialog ([69b59a1](https://github.com/gravitee-io/gravitee-ui-particles/commit/69b59a12573fcc30ef1088e4da5fbc84d4fff225))
* remove outlined apparence for gio-card-empty-state ([1423cbe](https://github.com/gravitee-io/gravitee-ui-particles/commit/1423cbeeec3763a5adca83068bb177e786f128f4))

# [12.10.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.9.0...v12.10.0) (2024-05-28)


### Features

* add check-circle icon ([045d9f2](https://github.com/gravitee-io/gravitee-ui-particles/commit/045d9f2fdc84e6a8aa0cc91d8fc78e72c2c9b041))

# [12.9.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.8.0...v12.9.0) (2024-05-15)


### Features

* added user-service icon ([8ee4461](https://github.com/gravitee-io/gravitee-ui-particles/commit/8ee4461c5366dee9156c9be931c7c667370b64a3))

# [12.8.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.7.0...v12.8.0) (2024-05-13)


### Features

* add open api icon ([d6f20a3](https://github.com/gravitee-io/gravitee-ui-particles/commit/d6f20a3ff87ffd485a537b26b34351996180ec05))

# [12.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.6.2...v12.7.0) (2024-05-02)


### Features

* add gateway cloud and self-hosted icons ([fcfb17f](https://github.com/gravitee-io/gravitee-ui-particles/commit/fcfb17f75f7a24f5f93e6e49435bb0e78d18f80c))

## [12.6.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.6.1...v12.6.2) (2024-04-29)


### Bug Fixes

* ci update release job to node 20 ([43f4fd3](https://github.com/gravitee-io/gravitee-ui-particles/commit/43f4fd33e59f9017c0948727ed72f7f5ab3f334d))

## [12.6.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.6.0...v12.6.1) (2024-04-18)


### Bug Fixes

* fix strange behaviour with [@for](https://github.com/for) + OnPush ([860cba1](https://github.com/gravitee-io/gravitee-ui-particles/commit/860cba1be1869d258f9b55cc0fed3266dcc5bdf3))

# [12.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.5.0...v12.6.0) (2024-04-16)


### Features

* add gio-description-list component ([bd4c050](https://github.com/gravitee-io/gravitee-ui-particles/commit/bd4c05094ce8214e71814704320ec039a835afea))

# [12.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.4.1...v12.5.0) (2024-04-10)


### Features

* add GioFormSelectionInline component ([42f9f8e](https://github.com/gravitee-io/gravitee-ui-particles/commit/42f9f8efa80a5d92367957f089bc4e658d869124))
* remove GioRadioButtonModule ([0c2ef92](https://github.com/gravitee-io/gravitee-ui-particles/commit/0c2ef921ca165232e17e22b8990e291bd6d875d8))

## [12.4.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.4.0...v12.4.1) (2024-04-10)


### Bug Fixes

* isReadOnly method from policy studio harness ([a1c82ef](https://github.com/gravitee-io/gravitee-ui-particles/commit/a1c82ef7986fa628b37603d88b1bdf5574ec0b16))

# [12.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.3.0...v12.4.0) (2024-04-10)


### Features

* add read only option to policy studio ([7e3a8b3](https://github.com/gravitee-io/gravitee-ui-particles/commit/7e3a8b3ebcd03a4707dfaa8d8e89cce73ea56f76))

# [12.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.2.0...v12.3.0) (2024-04-03)


### Features

* allow json-schema to use gio-cron as string format ([d63756e](https://github.com/gravitee-io/gravitee-ui-particles/commit/d63756ea0bfefc27628ed28aeb000f5ccdf45daf))
* improve cron style with last material version ([0e25f59](https://github.com/gravitee-io/gravitee-ui-particles/commit/0e25f590fbae0e15a59095936cada04e27d5857b))

# [12.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.1.0...v12.2.0) (2024-03-27)


### Features

* add a schematic to generate a component with a form by default ([9c8bc8f](https://github.com/gravitee-io/gravitee-ui-particles/commit/9c8bc8f52dd88af51b370bcf1b12f4d81eb04eb1))
* add a schematic to generate a component with table ([ff91aac](https://github.com/gravitee-io/gravitee-ui-particles/commit/ff91aacf2d2925ab825b295969823e172267746b))
* init schematics ([9e32ff9](https://github.com/gravitee-io/gravitee-ui-particles/commit/9e32ff97d0414578aa6bb4571389d28914206a5d))

# [12.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.0.2...v12.1.0) (2024-03-26)


### Features

* add spel language support to monaco editor ([6b5ae88](https://github.com/gravitee-io/gravitee-ui-particles/commit/6b5ae887cc06db1c1d34b975f76fd1be5bdc8026))

## [12.0.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.0.1...v12.0.2) (2024-03-18)


### Bug Fixes

* json-schema - Set initial control value when fomly has more stable ([08c304d](https://github.com/gravitee-io/gravitee-ui-particles/commit/08c304d6bb90c6636ff7ca348792aed1b8661539))

## [12.0.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v12.0.0...v12.0.1) (2024-03-18)


### Bug Fixes

* **angular:** round license expiration countdown number ([799e7f3](https://github.com/gravitee-io/gravitee-ui-particles/commit/799e7f3f20bee5cd8b69e78bff06453b22953cd5))
* fill for cloud icon ([f0dfd15](https://github.com/gravitee-io/gravitee-ui-particles/commit/f0dfd15043f7393a7e7f66005319aca358b430dd))

# [12.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v11.3.0...v12.0.0) (2024-03-07)


### Features

* improve use of Asciidoctor ([466341a](https://github.com/gravitee-io/gravitee-ui-particles/commit/466341a1437e2f63254c9bec10b1825ce60eea2a))
* update to Angular 17 ([b759247](https://github.com/gravitee-io/gravitee-ui-particles/commit/b75924779116bd35d6d70d148cb0b88546dc2067))


### BREAKING CHANGES

* Upgrade to Angular 17

# [11.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v11.2.0...v11.3.0) (2024-03-01)


### Features

* add product cloud icon ([14b4d82](https://github.com/gravitee-io/gravitee-ui-particles/commit/14b4d82a79582f004defd1e1e3aafdda22655c29))

# [11.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v11.1.0...v11.2.0) (2024-02-28)


### Features

* remove all use of material legacy stuff ([3fb574d](https://github.com/gravitee-io/gravitee-ui-particles/commit/3fb574d538554eaef9c369cf5e990ae5f0ba3dc8))

# [11.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v11.0.1...v11.1.0) (2024-02-28)


### Features

* increase body line-height ([4599ff3](https://github.com/gravitee-io/gravitee-ui-particles/commit/4599ff38997c17c188cf6f75480ec6b10b5e4671))

## [11.0.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v11.0.0...v11.0.1) (2024-02-27)


### Bug Fixes

* allow license directive input with undefined license ([bd196a7](https://github.com/gravitee-io/gravitee-ui-particles/commit/bd196a7e2c58e85ba10ced79b95e66ee4770caab))

# [11.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v10.2.0...v11.0.0) (2024-02-26)


### Features

* change signature of isMissingFeature$ in license service ([3fedb0e](https://github.com/gravitee-io/gravitee-ui-particles/commit/3fedb0e82b51cadd9a244fa092fa574e69dcd92b))


### BREAKING CHANGES

* The GioLicenseService+isMissingFeature$ signature is modified to accept
the feature as a string parameter instead of LicenseOptions object.

# [10.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v10.1.0...v10.2.0) (2024-02-23)


### Bug Fixes

* manage Plugin in license directive ([f7a46f2](https://github.com/gravitee-io/gravitee-ui-particles/commit/f7a46f26c3970cb74314c82f845509aed20756c5))


### Features

* use isExpired from server instead of calculating it ([c0f68b0](https://github.com/gravitee-io/gravitee-ui-particles/commit/c0f68b03e4e35e392e6eb0966782aaaa2c8df941))

# [10.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v10.0.0...v10.1.0) (2024-02-22)


### Features

* improve confirm dialog with last angular 16 feature ([3e78ac1](https://github.com/gravitee-io/gravitee-ui-particles/commit/3e78ac1dbbdf084d901d9726edec770db2eb305a))

# [10.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.6.0...v10.0.0) (2024-02-22)


### Bug Fixes

* add of Material colour codes based on the GIO colour code ([aebac1c](https://github.com/gravitee-io/gravitee-ui-particles/commit/aebac1c8f9ce46c1da6bca843066cfc1be4cd103))


### chore

* update to angular 16 ([f49c421](https://github.com/gravitee-io/gravitee-ui-particles/commit/f49c42186db542b61fe62ef5a9c48c59a8040d62))


### BREAKING CHANGES

* Upgrade to Angular 16

# [9.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.5.2...v9.6.0) (2024-02-20)


### Features

* remove deployed from LicenseOptions + calculate missing features with expiry date ([4e04e55](https://github.com/gravitee-io/gravitee-ui-particles/commit/4e04e553916bb0600e460de180cfa4e4adcd97ab))

## [9.5.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.5.1...v9.5.2) (2024-02-19)


### Bug Fixes

* use same border size for selector and search in the menu ([d350971](https://github.com/gravitee-io/gravitee-ui-particles/commit/d350971f04b2b19df23cfba4decb2f2c1a5bf216))

## [9.5.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.5.0...v9.5.1) (2024-02-16)


### Bug Fixes

* increase search border size ([e1feb61](https://github.com/gravitee-io/gravitee-ui-particles/commit/e1feb61dadf96a73f5af1bf7faaf8b0997497b8b))

# [9.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.4.1...v9.5.0) (2024-02-16)


### Bug Fixes

* decrease search border size ([6737b84](https://github.com/gravitee-io/gravitee-ui-particles/commit/6737b84300eb854cbc987b25fd451863aaa3fb38))


### Features

* add gio-empty-state component ([c819244](https://github.com/gravitee-io/gravitee-ui-particles/commit/c819244a54d88e61578d539b7047abdf8fe1fdc4))

## [9.4.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.4.0...v9.4.1) (2024-02-14)


### Bug Fixes

* use current color in cloud-settings icon circle ([a34029b](https://github.com/gravitee-io/gravitee-ui-particles/commit/a34029b68cfc368718d1a72f8f55bfa9fa50c361))

# [9.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.3.0...v9.4.0) (2024-02-13)


### Features

* add new icons ([107ffc9](https://github.com/gravitee-io/gravitee-ui-particles/commit/107ffc9b9e1d03a7d5b4f7c14c9b049ee3d1ccb6))

# [9.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.2.0...v9.3.0) (2024-02-12)


### Features

* add menu search component ([ac4b10f](https://github.com/gravitee-io/gravitee-ui-particles/commit/ac4b10fe24d40f8e1b950ab5e924f1a43d46e1cc))

# [9.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.1.0...v9.2.0) (2024-02-09)


### Features

* add support for html language into MonacoEditor ([3cf2505](https://github.com/gravitee-io/gravitee-ui-particles/commit/3cf25052921e47b0ad54411003429e074ac73d2c))

# [9.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.0.3...v9.1.0) (2024-02-09)


### Features

* **ui-angular:** add scope to License object ([eda598b](https://github.com/gravitee-io/gravitee-ui-particles/commit/eda598b1028453da82b9accb82ddb482eecd9769))

## [9.0.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.0.2...v9.0.3) (2024-02-08)


### Bug Fixes

* do not add default elevation to mat-card with appearance="outlined" ([b3e56af](https://github.com/gravitee-io/gravitee-ui-particles/commit/b3e56af171d69fcccc9b0c3d30b9bf2af587ad7e))
* force OEM color with new material button ([4704f6e](https://github.com/gravitee-io/gravitee-ui-particles/commit/4704f6e07a20023354a9f170db6241659bc2276d))
* improve badge display with only one char ([2bc886e](https://github.com/gravitee-io/gravitee-ui-particles/commit/2bc886e66d33a2cbb1125a94739be826a3f4fdd6))
* increase the size of a single icon in a button ([d738f19](https://github.com/gravitee-io/gravitee-ui-particles/commit/d738f19f123b6175e6ab2efcb02e5caf85fe5ace))

## [9.0.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.0.1...v9.0.2) (2024-02-01)


### Bug Fixes

* gio-license-expiration-notification formatting ([858d9b2](https://github.com/gravitee-io/gravitee-ui-particles/commit/858d9b216dbf1b70911c3efba0588123cdf2cd1a))
* style gio-menu-selector drop-down menu + handle oem customization ([0295f0f](https://github.com/gravitee-io/gravitee-ui-particles/commit/0295f0f2058028f665089e0bf1f70c53e8780f8a))

## [9.0.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v9.0.0...v9.0.1) (2024-01-29)


### Bug Fixes

* update semantic-release to correct publication on npm ([2ed9faa](https://github.com/gravitee-io/gravitee-ui-particles/commit/2ed9faa892bc588ddfa92236d0360d9fcc279a2c))

# [9.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v8.0.0...v9.0.0) (2024-01-29)


### chore

* upgrade to Angular 15 ([9d749ed](https://github.com/gravitee-io/gravitee-ui-particles/commit/9d749ed2e82990c58f79f35bf08836e508d13807))


### BREAKING CHANGES

* Upgrade to Angular 15

# [8.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.58.0...v8.0.0) (2024-01-26)


### chore

* bump to angular 14 ([6ae501b](https://github.com/gravitee-io/gravitee-ui-particles/commit/6ae501bd1b49eb8bf6c31b0f38d073e87784d176))


### BREAKING CHANGES

* Upgrade to Angular 14

# [7.58.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.57.0...v7.58.0) (2024-01-26)


### Bug Fixes

* am-2140 contact link in notification banner ([c6bf1d8](https://github.com/gravitee-io/gravitee-ui-particles/commit/c6bf1d8c6ffab50e5c2cbed4912955b117899bd2))
* **gio-form-tags-input:** refresh on form control changes ([93ac0e8](https://github.com/gravitee-io/gravitee-ui-particles/commit/93ac0e8bb56531761852911d97a5e5f284211bbf))


### Features

* apim-3748 notification banner when expire today ([72bd984](https://github.com/gravitee-io/gravitee-ui-particles/commit/72bd9847f653c305ad5012401be27ca4aec317aa))

# [7.57.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.56.1...v7.57.0) (2024-01-22)


### Features

* change method name to match `expiresAt` returned by /license ([de3b4ca](https://github.com/gravitee-io/gravitee-ui-particles/commit/de3b4ca0c9844946a4a737ac3f968fa97f43dba8))

## [7.56.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.56.0...v7.56.1) (2024-01-19)


### Bug Fixes

* export gio license expiration notification ([745eafe](https://github.com/gravitee-io/gravitee-ui-particles/commit/745eafea45a3f388e1950d61d29e18f7750f1815))

# [7.56.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.55.0...v7.56.0) (2024-01-19)


### Features

* add expiration date to license + service ([0dce30c](https://github.com/gravitee-io/gravitee-ui-particles/commit/0dce30cf5b843d67768142f6e1b9a58aabbccc25))

# [7.55.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.54.0...v7.55.0) (2024-01-18)


### Features

* **ui-angular:** add license expiration notification component ([b20942e](https://github.com/gravitee-io/gravitee-ui-particles/commit/b20942e6b540e8209ab1c0474acd9b5d6cbfc9f8))
* **ui-angular:** add license expiration notification to menu ([50e547a](https://github.com/gravitee-io/gravitee-ui-particles/commit/50e547aff8f9859db71529689af5389fe9f2b921))

# [7.54.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.53.0...v7.54.0) (2024-01-17)


### Features

* add shield-star icon ([0919855](https://github.com/gravitee-io/gravitee-ui-particles/commit/0919855706e57c435301c237305234bb8a46a9e4))

# [7.53.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.52.0...v7.53.0) (2024-01-15)


### Features

* **license-service:** add method to check license has all features in a list ([e366613](https://github.com/gravitee-io/gravitee-ui-particles/commit/e3666132a402a55ec461cb531ddaf603142261b8))

# [7.52.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.51.1...v7.52.0) (2024-01-02)


### Features

* **policy-studio:** keep original text formatting for flow conditions ([249c9dc](https://github.com/gravitee-io/gravitee-ui-particles/commit/249c9dc47cff7bd3df04a102bd393c6c01fd96a8))

## [7.51.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.51.0...v7.51.1) (2023-12-12)


### Bug Fixes

* remove `for await` use parallel instead ([b23b3ae](https://github.com/gravitee-io/gravitee-ui-particles/commit/b23b3ae360dec708ad0e25136b752da30e80fa74))

# [7.51.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.50.0...v7.51.0) (2023-12-11)


### Features

* improve content part for dialogs ([8be9b1a](https://github.com/gravitee-io/gravitee-ui-particles/commit/8be9b1a32bafe77445e197025b9d11c15ceec37f))

# [7.50.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.49.2...v7.50.0) (2023-11-22)


### Features

* **monaco-editor:** add option to disable minimap ([016104c](https://github.com/gravitee-io/gravitee-ui-particles/commit/016104cfd5956e7c812e4573d0487aa99a8df04a))

## [7.49.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.49.1...v7.49.2) (2023-11-21)


### Bug Fixes

* **gio-menu:** remove disable state on selector when only one value ([80aa543](https://github.com/gravitee-io/gravitee-ui-particles/commit/80aa5434a4175c45938918b38db94639439852f3))

## [7.49.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.49.0...v7.49.1) (2023-11-20)


### Bug Fixes

* **gio-menu:** apply color to arrow in Organization select ([87f31a9](https://github.com/gravitee-io/gravitee-ui-particles/commit/87f31a93180ce43d5245dc4754aef24b569bd5f4))

# [7.49.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.48.0...v7.49.0) (2023-11-20)


### Features

* make utm parameters optional in CTA URLs ([c059437](https://github.com/gravitee-io/gravitee-ui-particles/commit/c059437959d9b9c8c657d936ad7996effc98ec4e))

# [7.48.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.47.0...v7.48.0) (2023-11-15)


### Features

* add isOEM method in license service ([d477fd5](https://github.com/gravitee-io/gravitee-ui-particles/commit/d477fd5612584ceada68fd2da0ff9b22da01a3c1))

# [7.47.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.46.0...v7.47.0) (2023-11-15)


### Features

* add examples of customized logo in top bar ([38e22b4](https://github.com/gravitee-io/gravitee-ui-particles/commit/38e22b488f5e1a031f3e286753c5092920ba9001))

# [7.46.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.45.1...v7.46.0) (2023-11-13)


### Features

* expose theme style calculation in a service ([0311ae3](https://github.com/gravitee-io/gravitee-ui-particles/commit/0311ae310e9d634745b723a173c0811578f6e11a))

## [7.45.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.45.0...v7.45.1) (2023-11-07)


### Bug Fixes

* remove unnecessary HttpClientModule ([289732d](https://github.com/gravitee-io/gravitee-ui-particles/commit/289732d6d49d942841712825cbe0d58c7cb69b6d))

# [7.45.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.44.0...v7.45.0) (2023-11-07)


### Features

* **oem:** customize light submenu ([dc7cf3e](https://github.com/gravitee-io/gravitee-ui-particles/commit/dc7cf3eb4e13ac366181afddd4046463353b7eb2))

# [7.44.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.43.0...v7.44.0) (2023-11-06)


### Features

* **oem:** remove dark mode option ([446bc1c](https://github.com/gravitee-io/gravitee-ui-particles/commit/446bc1cb4c3ab76405f8d178feac2f2bf692d5c2))

# [7.43.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.42.0...v7.43.0) (2023-11-03)


### Features

* **oem:** add oem customization to top bar ([b472ff5](https://github.com/gravitee-io/gravitee-ui-particles/commit/b472ff5ca16ae4ad9fde7db8a6d0692c4a092b73))

# [7.42.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.41.0...v7.42.0) (2023-10-31)


### Features

* move all components that can be customized for OEM partners in a dedicated folder ([f9da6e9](https://github.com/gravitee-io/gravitee-ui-particles/commit/f9da6e937f3909b5d88d28b46838d3d454e8ca8f))

# [7.41.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.40.0...v7.41.0) (2023-10-31)


### Features

* **oem:** add global view for oem theme + docs ([b312bc9](https://github.com/gravitee-io/gravitee-ui-particles/commit/b312bc90b81d627574ca0fd52d9777e34a24c8c4))

# [7.40.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.39.0...v7.40.0) (2023-10-31)


### Bug Fixes

* do not resize icons into banner ([02d9713](https://github.com/gravitee-io/gravitee-ui-particles/commit/02d971327ad4f729c7bbf8a4ce022d0b200201d6))
* export GioFormHeadersLabelComponent ([9e751c8](https://github.com/gravitee-io/gravitee-ui-particles/commit/9e751c87d9f10ab59cb5839670cd358d6bb0cecc))
* fix angular form error with formControlName ([5b86a4d](https://github.com/gravitee-io/gravitee-ui-particles/commit/5b86a4d9c6904d5e06c1decf9b61f3d937d4c9ad))


### Features

* allow linting of -- and - variables ([0038c81](https://github.com/gravitee-io/gravitee-ui-particles/commit/0038c81897b56678ed9448fd852798dc43d2c13a))
* customize menu colors ([07b7d9c](https://github.com/gravitee-io/gravitee-ui-particles/commit/07b7d9c9dcd5fdc39c943920dc16cc229c31ef15))

# [7.39.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.38.1...v7.39.0) (2023-10-30)


### Features

* add collapsible mode for banner ([61bfe52](https://github.com/gravitee-io/gravitee-ui-particles/commit/61bfe52459a9a3fd55351e389d5c558a78855e7d))
* add label to gio-form-headers like in gio-form-cron and like material field ([09afa1a](https://github.com/gravitee-io/gravitee-ui-particles/commit/09afa1a2e22436ea91a0d77f8b082f11930be29f))
* improve form-cron disabled display ([4377f5a](https://github.com/gravitee-io/gravitee-ui-particles/commit/4377f5ae3b0acdd8f9261944e02e3e9a4b98be79))
* improve form-headers disabled display ([34fb877](https://github.com/gravitee-io/gravitee-ui-particles/commit/34fb8771080bc69f9ea64e6d9c7e2c5f2e1ce324))

## [7.38.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.38.0...v7.38.1) (2023-10-26)


### Bug Fixes

* use type=btn on clipboard to prevent form submit ([d6509fd](https://github.com/gravitee-io/gravitee-ui-particles/commit/d6509fd575995a2106671088089f06e74badf417))

# [7.38.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.37.5...v7.38.0) (2023-10-24)


### Bug Fixes

* **gio-form-tags-input:** call autocomplete options on focus ([21f2a45](https://github.com/gravitee-io/gravitee-ui-particles/commit/21f2a4582d1ff90cb20d86d1eaf7906b115ba60b))
* **gio-loader:** force no margin for mat-icon ([392f001](https://github.com/gravitee-io/gravitee-ui-particles/commit/392f00149f2abd7f66dffc17db14b7166796fc3f))


### Features

* improve a11y on clipboard components ([dda05dc](https://github.com/gravitee-io/gravitee-ui-particles/commit/dda05dcfc31dc005a566536d9a289c109028bc09))

## [7.37.5](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.37.4...v7.37.5) (2023-10-20)


### Bug Fixes

* **gio-form-tags-input:** fix disabled state behavior ([2776f00](https://github.com/gravitee-io/gravitee-ui-particles/commit/2776f004621beb2e8749efdc1a6f1ce278780f51))

## [7.37.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.37.3...v7.37.4) (2023-10-18)


### Bug Fixes

* export radio button content component in public api ([3e360d2](https://github.com/gravitee-io/gravitee-ui-particles/commit/3e360d22c4fe9f9be21a60e7b721db0611ca58b2))

## [7.37.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.37.2...v7.37.3) (2023-10-16)


### Bug Fixes

* enable markdown in monaco editor ([5284bf2](https://github.com/gravitee-io/gravitee-ui-particles/commit/5284bf2e1d59831a801cfdc5af343b357404f562))

## [7.37.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.37.1...v7.37.2) (2023-10-16)


### Bug Fixes

* change tags inputs detection to OnPush to avoid duplicated API calls with displayValueWith ([45e9e2e](https://github.com/gravitee-io/gravitee-ui-particles/commit/45e9e2e529d6e93f7ed4e428740990e243436db4))

## [7.37.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.37.0...v7.37.1) (2023-10-13)


### Bug Fixes

* json-schema - move init default value higher up in the lifecycle ([c19345d](https://github.com/gravitee-io/gravitee-ui-particles/commit/c19345d42737caf607b278ced6be3b9e1ad4bbb4))

# [7.37.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.36.0...v7.37.0) (2023-10-13)


### Bug Fixes

* policy-studio - enable save button if json-schema are valid when ready ([6c2e9c9](https://github.com/gravitee-io/gravitee-ui-particles/commit/6c2e9c94542b531ab3950cfd6fa54db160baea86))
* policy-studio - unlock Save button after 5s ([ac31625](https://github.com/gravitee-io/gravitee-ui-particles/commit/ac3162533dbf701813c3cc04965f06080e638500))


### Features

* add ready output to form-json schema component ([38912a3](https://github.com/gravitee-io/gravitee-ui-particles/commit/38912a383c6bbd28b599fb7374032dfe8c86b25f))
* improve policy catalog filters ([c286a63](https://github.com/gravitee-io/gravitee-ui-particles/commit/c286a63fe8d9fc4314b2b6e02cd69fb096119ff1))
* init control value with default value without emit event ([93d6701](https://github.com/gravitee-io/gravitee-ui-particles/commit/93d6701de4bd85e8b79b950e7b49480a4cdfdefc))

# [7.36.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.35.0...v7.36.0) (2023-10-13)


### Bug Fixes

* fix misspelling in gio-form-slide-toggle folder ([1204b91](https://github.com/gravitee-io/gravitee-ui-particles/commit/1204b91e547f7109e7646647d8560e2cf3e8ea45))


### Features

* create component for custom radio ([acc86ab](https://github.com/gravitee-io/gravitee-ui-particles/commit/acc86ab3cb9fa33cebdd6c8b7ed1f4d166ea2dfa))

# [7.35.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.34.0...v7.35.0) (2023-10-09)


### Bug Fixes

* cron-form - disabled state without initial value ([fe8b024](https://github.com/gravitee-io/gravitee-ui-particles/commit/fe8b02411dedf2cf1b9e9183f7ac6426aa3cc651))
* cron-form - full width by default ([70699b3](https://github.com/gravitee-io/gravitee-ui-particles/commit/70699b342df2f23b6e0e418973d75a0565bbabe0))
* cron-form - make invalid / touched state the same as material behaviour ([109613f](https://github.com/gravitee-io/gravitee-ui-particles/commit/109613fe98319108392dee22810623b1d7ddbd21))


### Features

* cron-form - add label & hint like material form field ([6af4bb5](https://github.com/gravitee-io/gravitee-ui-particles/commit/6af4bb589c8b68c8e3840270d2ee8638753d76ea))

# [7.34.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.33.0...v7.34.0) (2023-10-05)


### Features

* **license:** improve custom dialog ([29f3adf](https://github.com/gravitee-io/gravitee-ui-particles/commit/29f3adfda3d70627be6b8a523fe7469730924d02))

# [7.33.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.32.0...v7.33.0) (2023-10-04)


### Bug Fixes

* form-cron - throw when cron does not have 6 parts ([33b7c97](https://github.com/gravitee-io/gravitee-ui-particles/commit/33b7c974599ea9df3d209eb90987244284a7765c))


### Features

* cron-form - check from valueChanges job ([7594482](https://github.com/gravitee-io/gravitee-ui-particles/commit/7594482b1112ff8f6a8a35630f3156d8d25441dc))
* cron-form - handle default undefined value ([6b8aa59](https://github.com/gravitee-io/gravitee-ui-particles/commit/6b8aa590ddd2f6906089fdd3eb1385cf7032159b))
* cron-form - impl error management & display ([23f2093](https://github.com/gravitee-io/gravitee-ui-particles/commit/23f20939b32e0aceb30322fb712af70dd7cecb50))
* cron-form - impl small display mode ([b60d759](https://github.com/gravitee-io/gravitee-ui-particles/commit/b60d759c728a8c1480fd1f38d14d31f3334bf7d8))
* cron-form - implement disabled state ([dcd0d80](https://github.com/gravitee-io/gravitee-ui-particles/commit/dcd0d807e6378fd22a51bb28818db2ce93551645))
* cron-form - improve UI / UX ([c78d30d](https://github.com/gravitee-io/gravitee-ui-particles/commit/c78d30d0048ca5fbfd50a13a0164b760921b1e17))
* cron-form - trim & ignore extra space ([eda2898](https://github.com/gravitee-io/gravitee-ui-particles/commit/eda28981cb170e052eeed518da53d0c9acdd0f5b))

# [7.32.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.31.0...v7.32.0) (2023-10-03)


### Features

* cron-form - display selected value as cron expression ([b8df079](https://github.com/gravitee-io/gravitee-ui-particles/commit/b8df079bb9f53e344d236920fc43bdd29aa2457f))
* cron-form - impl default value for each mode ([675150e](https://github.com/gravitee-io/gravitee-ui-particles/commit/675150e2c75eedd67d9aea05fba3a6287ad47e2e))
* cron-form - init mode display for given value ([5b9f86c](https://github.com/gravitee-io/gravitee-ui-particles/commit/5b9f86cefbd5209394039b3da120bbd61620bedf))
* cron-form - rework cronDescription and add toCronExpression function ([0b06cea](https://github.com/gravitee-io/gravitee-ui-particles/commit/0b06cea07ff870e89a4bea0be01494904686d5ce))
* init adapter to convert cron string to displayable object ([f1d7749](https://github.com/gravitee-io/gravitee-ui-particles/commit/f1d77498adc3e85351e4263803c6112796b933c4))
* init empty form cron component ([bc9025b](https://github.com/gravitee-io/gravitee-ui-particles/commit/bc9025bcc33d1b7c396faba8ac6628399fba74e3))
* init form-cron html template ([2758788](https://github.com/gravitee-io/gravitee-ui-particles/commit/27587882abd701d9b4fb5c28cb1e1751a46eaf42))

# [7.31.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.30.0...v7.31.0) (2023-09-29)


### Features

* add http-get and http-post icons ([a667fd4](https://github.com/gravitee-io/gravitee-ui-particles/commit/a667fd4b9e073af52aded3176fe5c7577e35dc0c))
* add open-id icon ([97be504](https://github.com/gravitee-io/gravitee-ui-particles/commit/97be5045e06f2dfb024f550498f8752b51571f37))
* add sse icon ([929c1a4](https://github.com/gravitee-io/gravitee-ui-particles/commit/929c1a4649b2764daf9ee73e48fc2c9fcec6c7a2))

# [7.30.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.29.3...v7.30.0) (2023-09-29)


### Features

* add gio-button-toggle-group component ([2ea897b](https://github.com/gravitee-io/gravitee-ui-particles/commit/2ea897ba2f42cb916a189c7cdf113c7fd6d78b3c))

## [7.29.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.29.2...v7.29.3) (2023-09-14)


### Bug Fixes

* **json-schema:** not emit valueChanges by default on init ([4f373aa](https://github.com/gravitee-io/gravitee-ui-particles/commit/4f373aa87f06cc9aee715519c47f05921dafd27b))

## [7.29.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.29.1...v7.29.2) (2023-08-18)


### Bug Fixes

* **license:** remove storybook stuff from implementation ([c5a2fa4](https://github.com/gravitee-io/gravitee-ui-particles/commit/c5a2fa4dd067e6084e86e14e348b892a8c9f8f07))

## [7.29.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.29.0...v7.29.1) (2023-08-10)


### Bug Fixes

* extract trialResourceURL ([9863fa3](https://github.com/gravitee-io/gravitee-ui-particles/commit/9863fa392e90ada94251300311ac6fb72648f515))

# [7.29.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.9...v7.29.0) (2023-08-10)


### Features

* add gio-license components ([249e62e](https://github.com/gravitee-io/gravitee-ui-particles/commit/249e62e2b64ee102b4b7b7c37b6e65ea071a22f8))

## [7.28.9](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.8...v7.28.9) (2023-08-03)


### Bug Fixes

* request phase on add flow ([5431eab](https://github.com/gravitee-io/gravitee-ui-particles/commit/5431eab9574cc259f3f8da43373b83373d9d8459))

## [7.28.8](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.7...v7.28.8) (2023-07-20)


### Bug Fixes

* show phase by operation specified ([ca7542e](https://github.com/gravitee-io/gravitee-ui-particles/commit/ca7542e4510357e3144b61af4147ad367b322aee))

## [7.28.7](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.6...v7.28.7) (2023-07-20)


### Bug Fixes

* disable mutlischema mat-select when form is disabled ([5448c41](https://github.com/gravitee-io/gravitee-ui-particles/commit/5448c41ad2699d8c84933eb567b5c07c08e063a0))

## [7.28.6](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.5...v7.28.6) (2023-07-12)


### Bug Fixes

* **gio-submenu:** add static input flag to force submenu renderer ([4cd5dee](https://github.com/gravitee-io/gravitee-ui-particles/commit/4cd5dee5d0672fb86a12b91f5788a1dc66663307))

## [7.28.5](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.4...v7.28.5) (2023-07-07)


### Bug Fixes

* do not display deprecated form json schema form fields ([39b1b86](https://github.com/gravitee-io/gravitee-ui-particles/commit/39b1b86e57cc4a59526801f0c951cb83771ce306))

## [7.28.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.3...v7.28.4) (2023-07-06)


### Bug Fixes

* add a boolean to accept only tags available in autocomplete options ([f64e7cd](https://github.com/gravitee-io/gravitee-ui-particles/commit/f64e7cd5aa189fc7359f46faabb0721cbdbd82d1))

## [7.28.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.2...v7.28.3) (2023-07-06)


### Bug Fixes

* add trial url to proxy policies ([815b623](https://github.com/gravitee-io/gravitee-ui-particles/commit/815b623cbfd81d2915bdf47831c859d1b13ea633))

## [7.28.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.1...v7.28.2) (2023-07-05)


### Bug Fixes

* add light theme option to submenu group ([2e059ca](https://github.com/gravitee-io/gravitee-ui-particles/commit/2e059ca70ae636cf6b1f83198fed63cb8a611b94))

## [7.28.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.28.0...v7.28.1) (2023-07-05)


### Bug Fixes

* sort policies categories ([e3ba825](https://github.com/gravitee-io/gravitee-ui-particles/commit/e3ba8253f5f82e723771d0a6723ae52fdb66daa9))

# [7.28.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.27.0...v7.28.0) (2023-07-05)


### Features

* add enumLabelMap to set label to json-schema enum ([d54ddf0](https://github.com/gravitee-io/gravitee-ui-particles/commit/d54ddf0f2f47bf4f6e42db5a03d5fc9c389416bd))
* improve GioFormTagsInputComponent to add dynamic search autocomplete ([8317cc0](https://github.com/gravitee-io/gravitee-ui-particles/commit/8317cc0bd3cc66e3065819dc10e30808c856e93c))

# [7.27.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.26.0...v7.27.0) (2023-07-05)


### Features

* display cta banner when undeployed policy is selected ([11c1537](https://github.com/gravitee-io/gravitee-ui-particles/commit/11c15374c81487ff346cd84482ef4cc5d00a882e))

# [7.26.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.25.0...v7.26.0) (2023-07-03)


### Bug Fixes

* improve mapping of header values in gio-form-headers ([bfee846](https://github.com/gravitee-io/gravitee-ui-particles/commit/bfee846f51133ce0daf7ece3211b0b21317e77bc))


### Features

* disable or enable a step in a flow ([4864fbc](https://github.com/gravitee-io/gravitee-ui-particles/commit/4864fbc3aa09dd8182fdf701b2860af6fb25373f))

# [7.25.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.24.2...v7.25.0) (2023-06-30)


### Bug Fixes

* prefere @Directive() for abstract component ([5e51c96](https://github.com/gravitee-io/gravitee-ui-particles/commit/5e51c96cf62b856d2333d2e2a4a95e64cccb0862))


### Features

* improve json-schema GioUiTypeConfig to allow to pass props ([a31c427](https://github.com/gravitee-io/gravitee-ui-particles/commit/a31c42723660fd90808ddf81e80c7af538eb0937))

## [7.24.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.24.1...v7.24.2) (2023-06-29)


### Bug Fixes

* error with custom array header ([e74e0c4](https://github.com/gravitee-io/gravitee-ui-particles/commit/e74e0c41f6c4901992afa8c2b54430823985f957))

## [7.24.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.24.0...v7.24.1) (2023-06-29)


### Bug Fixes

* improve Policy Studio on some unexpected behaviour ([11d746a](https://github.com/gravitee-io/gravitee-ui-particles/commit/11d746aafe1a64b033335f0a04d604096a8e9108))

# [7.24.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.23.1...v7.24.0) (2023-06-29)


### Bug Fixes

* **console:** fix disabled json-schema ([d5388fb](https://github.com/gravitee-io/gravitee-ui-particles/commit/d5388fbed711ccc6914801488d023d1687cc9834))


### Features

* add GioClipboard component ([79e28d2](https://github.com/gravitee-io/gravitee-ui-particles/commit/79e28d23fd5d29efc2b46dc91a734ce663ff56bd))

## [7.23.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.23.0...v7.23.1) (2023-06-28)


### Bug Fixes

* improved a few things to have better UX ([34d2c5d](https://github.com/gravitee-io/gravitee-ui-particles/commit/34d2c5d8c15e6c809113f89acc7de14cf2796a33))

# [7.23.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.22.2...v7.23.0) (2023-06-28)


### Bug Fixes

* fix some observable errors on menu reduce ([88e411f](https://github.com/gravitee-io/gravitee-ui-particles/commit/88e411fc474861823d9380ba186ad8d49bfe8c4d))
* handle empty json-schema and documentation ([5bfa77f](https://github.com/gravitee-io/gravitee-ui-particles/commit/5bfa77f222a34d8000a556013a59ef611f7a3ce5))


### Features

* add constant to improve dialog width ([a802f25](https://github.com/gravitee-io/gravitee-ui-particles/commit/a802f25b08c64901d1fc5545baff6bb05dabf470))
* add validator on header key ([8b9edd5](https://github.com/gravitee-io/gravitee-ui-particles/commit/8b9edd5cd04d257961cfd1b9bd27141281198448))
* feedback from UI/UX team ([60584c6](https://github.com/gravitee-io/gravitee-ui-particles/commit/60584c6b39b41a113ec9eeff38051c58d6e5ba7b))
* improve button with icon only ([b2371a6](https://github.com/gravitee-io/gravitee-ui-particles/commit/b2371a6dfbc558bf94790c0f2c034ae93dab2eb0))
* move dialog buttons to the left to keep the console unified ([10aacc0](https://github.com/gravitee-io/gravitee-ui-particles/commit/10aacc0f539c0e81409590ea68dcba04a447902c))

## [7.22.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.22.1...v7.22.2) (2023-06-28)


### Bug Fixes

* check disabled state of array fields after adding en entry ([5e37fef](https://github.com/gravitee-io/gravitee-ui-particles/commit/5e37fef02f3059cdd3910ee60cdded080ad2dfdb))

## [7.22.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.22.0...v7.22.1) (2023-06-27)


### Bug Fixes

* disable buttons in json schema components ([d363e78](https://github.com/gravitee-io/gravitee-ui-particles/commit/d363e7866fbf557dce687957bfb75f79350263f4))

# [7.22.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.21.1...v7.22.0) (2023-06-27)


### Features

* add mat-icon-right class for right icon in btn ([3538d39](https://github.com/gravitee-io/gravitee-ui-particles/commit/3538d39c50a16e5d8d7cca26bdfb8891f51d7ede))

## [7.21.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.21.0...v7.21.1) (2023-06-26)


### Bug Fixes

* correctly handle entrypoints for message API ([ad33b3c](https://github.com/gravitee-io/gravitee-ui-particles/commit/ad33b3cb039b24fdc0667e731635e7b5d00ab523))

# [7.21.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.20.0...v7.21.0) (2023-06-26)


### Bug Fixes

* small ui/ux improvement ([284f0e6](https://github.com/gravitee-io/gravitee-ui-particles/commit/284f0e6287d9a79c383d2e170b89363f9dc0e116))


### Features

* impl condition for flow and step ([6c551f1](https://github.com/gravitee-io/gravitee-ui-particles/commit/6c551f1048e8ed4e636b8244a914d1e7a4d85a32))

# [7.20.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.19.0...v7.20.0) (2023-06-23)


### Features

* add categories selection into policies catalog ([2161120](https://github.com/gravitee-io/gravitee-ui-particles/commit/216112081b8ea9bb1c7c5dbc72795df00a63cf5b))
* add json-schema option to select monaco editor language ([c88786d](https://github.com/gravitee-io/gravitee-ui-particles/commit/c88786dbed423d288b0727627641ed8a781186e1))
* change save button to saving...  on click ([c23e350](https://github.com/gravitee-io/gravitee-ui-particles/commit/c23e350ac6e33a54779439e66f4564afd86fbb98))
* small ui/ux improvement ([d99e198](https://github.com/gravitee-io/gravitee-ui-particles/commit/d99e1987cbc70062b374801b4540a5b2b3c69111))

# [7.19.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.18.0...v7.19.0) (2023-06-22)


### Bug Fixes

* improve display with long naming ([2865518](https://github.com/gravitee-io/gravitee-ui-particles/commit/2865518543e0348a5397b4f4e7176e4ea13dced7))


### Features

* add loading mode for policy studio ([bbb3ce0](https://github.com/gravitee-io/gravitee-ui-particles/commit/bbb3ce0da8e37f7397132f1dcb570b0568798470))
* add message when no polices into catalog ([ee45e5b](https://github.com/gravitee-io/gravitee-ui-particles/commit/ee45e5be3c9f1246da501126aed56e4800c66d35))
* small css improvement ([3a8d71e](https://github.com/gravitee-io/gravitee-ui-particles/commit/3a8d71e4aa90a957add740497fc7f0361b52c621))

# [7.18.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.17.3...v7.18.0) (2023-06-22)


### Bug Fixes

* add href to have the right link display ([c407bc2](https://github.com/gravitee-io/gravitee-ui-particles/commit/c407bc2f678b1df105f7261e9809d546640388df))
* select fist flow ([fce2f58](https://github.com/gravitee-io/gravitee-ui-particles/commit/fce2f5867cdc50c892ef3a0423402120017af6bb))


### Features

* add gio-asciidoctor component for documentation ([fda1397](https://github.com/gravitee-io/gravitee-ui-particles/commit/fda139723667a4d2824288c3629d9123241f9d60))
* add policy documentation into step-form component ([c9bb1ef](https://github.com/gravitee-io/gravitee-ui-particles/commit/c9bb1ef74744c13e4bab53e6a1e4bad3bb986d23))

## [7.17.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.17.2...v7.17.3) (2023-06-21)


### Bug Fixes

* **json-schema:** json-schema reorder code on init ([c2763b5](https://github.com/gravitee-io/gravitee-ui-particles/commit/c2763b56bf9bf47d14e3ad9c1fa366c0eb98cb35))

## [7.17.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.17.1...v7.17.2) (2023-06-20)


### Bug Fixes

* **json-schema:** move add validator into ngAfterViewInit ([b575b2d](https://github.com/gravitee-io/gravitee-ui-particles/commit/b575b2dfb2a0a11a64dbfa30cee9ca49010b1422))

## [7.17.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.17.0...v7.17.1) (2023-06-20)


### Bug Fixes

* **json-schema:** move stateChanges subscribe into ngAfterViewInit ([14b4dc2](https://github.com/gravitee-io/gravitee-ui-particles/commit/14b4dc2a956e64afb488c74d9b5a094a832fc407))

# [7.17.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.16.1...v7.17.0) (2023-06-20)


### Features

* update gio-table-light style ([47e11ae](https://github.com/gravitee-io/gravitee-ui-particles/commit/47e11ae2e54312535300c3801515b66dbeb51118))

## [7.16.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.16.0...v7.16.1) (2023-06-20)


### Bug Fixes

* **gio-submenu:** add detectChanges after observables ([a838c42](https://github.com/gravitee-io/gravitee-ui-particles/commit/a838c42f8c84dcdbdb31d5728418aac285982431))

# [7.16.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.15.0...v7.16.0) (2023-06-20)


### Features

* add theme light to gio-submenu ([c0de755](https://github.com/gravitee-io/gravitee-ui-particles/commit/c0de7550089f8db825be851d53c3aec7d2a8e43e))

# [7.15.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.14.0...v7.15.0) (2023-06-19)


### Bug Fixes

* improve some behaviour when ChangeDetectionStrategy is not OnPush ([24f9d03](https://github.com/gravitee-io/gravitee-ui-particles/commit/24f9d0365c14b4126260a9b001ae8abfe28b3ce8))


### Features

* add policy configuration with json schema form ([38ae43c](https://github.com/gravitee-io/gravitee-ui-particles/commit/38ae43ca95e472a9172f3a22ec9ccd0307180c66))

# [7.14.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.13.0...v7.14.0) (2023-06-15)


### Features

* delete a policy from a flow in policy studio ([2c96724](https://github.com/gravitee-io/gravitee-ui-particles/commit/2c96724acf3fa4629759aa651d7fc180236042cc))

# [7.13.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.12.0...v7.13.0) (2023-06-14)


### Bug Fixes

* make add policy into undefined phase work and improve Ui ([4d234ef](https://github.com/gravitee-io/gravitee-ui-particles/commit/4d234ef6ea4ed87d5ffad0b34df47864bf21bccb))


### Features

* display step policy icon ([396be91](https://github.com/gravitee-io/gravitee-ui-particles/commit/396be912dc4a88684336ac2f32bd456f99b08a93))
* impl "add step" into flow phase ([668f6aa](https://github.com/gravitee-io/gravitee-ui-particles/commit/668f6aa9680cbdc661385e70553be513a1877a35))
* impl edit step config with step-edit-dialog ([8939d11](https://github.com/gravitee-io/gravitee-ui-particles/commit/8939d11aa533e3648244ce00cec74577321bf0cd))
* start impl Add and Edit step policy ([ab64c90](https://github.com/gravitee-io/gravitee-ui-particles/commit/ab64c90e3ceb0ba894924da60ebec0f28cd3ebb9))

# [7.12.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.11.0...v7.12.0) (2023-06-13)


### Features

* filter policies catalog with ExecutionPhase ([219e7d0](https://github.com/gravitee-io/gravitee-ui-particles/commit/219e7d02ccbdc434864e8a8bb466510b81a50578))
* impl add policy button with policy catalog dialog ([d19713d](https://github.com/gravitee-io/gravitee-ui-particles/commit/d19713d6be641896f448e531df46a72adc29e373))
* init empty policy form dialog ([df8c63d](https://github.com/gravitee-io/gravitee-ui-particles/commit/df8c63d568c3dc4c239d2e158e53c74222f26176))
* init policy-form component ([b3e95dd](https://github.com/gravitee-io/gravitee-ui-particles/commit/b3e95ddee24dea80eb6d47801784d5fe77e4348b))
* start to impl policies catalog dialog ([79d91d0](https://github.com/gravitee-io/gravitee-ui-particles/commit/79d91d08feb116a71061bd70529fa96a21a48a53))

# [7.11.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.10.1...v7.11.0) (2023-06-12)


### Features

* **gio-menu:** add optional rigth icon to items ([15f2e8b](https://github.com/gravitee-io/gravitee-ui-particles/commit/15f2e8b361f44bdda8b318188c3450bcda13906b))

## [7.10.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.10.0...v7.10.1) (2023-06-12)


### Bug Fixes

* the HTTP verb OPTIONS ends with an S ([8831c68](https://github.com/gravitee-io/gravitee-ui-particles/commit/8831c68beb55099af143efbaf150cbfeb9f4fc1d))

# [7.10.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.9.2...v7.10.0) (2023-06-09)


### Bug Fixes

* center material button with icon ([7eb21ea](https://github.com/gravitee-io/gravitee-ui-particles/commit/7eb21eafe79bbb37946febefaebbd2098bc5b565))
* **flow-execution:** fix save output when adding a flow execution configuration ([63f25e4](https://github.com/gravitee-io/gravitee-ui-particles/commit/63f25e44d579fdb248bf0c4925da9fa6520bd894))
* **flow-execution:** remove useless result type ([976118d](https://github.com/gravitee-io/gravitee-ui-particles/commit/976118d0100239890bc21855e4b65a359848274d))


### Features

* display steps into phase - Message focus ([4cca445](https://github.com/gravitee-io/gravitee-ui-particles/commit/4cca445b8b785dcc4773c18a2e4b762d24405291))
* display steps into phase - Proxy focus ([49507a9](https://github.com/gravitee-io/gravitee-ui-particles/commit/49507a93248331157b97b7cc09af763cabe91040))
* impl the display for policy component ([be0ce2b](https://github.com/gravitee-io/gravitee-ui-particles/commit/be0ce2b03a92e5ef399aa6cd80e8d8adb9f2f459))
* increase host padding to 16px ([f2cd0dc](https://github.com/gravitee-io/gravitee-ui-particles/commit/f2cd0dcc185fd4f6f8ddbf7db122a9f1556ea57d))
* remove menu right shadow ([ffd1e6f](https://github.com/gravitee-io/gravitee-ui-particles/commit/ffd1e6fd60072782a9bbada420ee2a4e0b8241ea))

## [7.9.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.9.1...v7.9.2) (2023-06-09)


### Bug Fixes

* detect changes on chip removal in `gio-form-tags-input` ([4e0b98b](https://github.com/gravitee-io/gravitee-ui-particles/commit/4e0b98b8ec66b9b59c728e0adfe460c11ff1bda3))

## [7.9.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.9.0...v7.9.1) (2023-06-09)


### Bug Fixes

* declare and export GioFormSlideToggleDirective ([48ec04a](https://github.com/gravitee-io/gravitee-ui-particles/commit/48ec04a86b3aa7e3bd45942ae41b6ab8e4ab3486))

# [7.9.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.8.0...v7.9.0) (2023-06-09)


### Features

* add a new component to configure the flow execution ([54033d0](https://github.com/gravitee-io/gravitee-ui-particles/commit/54033d0321eec70b7b933a15c5b81321e2c2bc33))
* use flow execution form in policy-studio ([d5bd7e9](https://github.com/gravitee-io/gravitee-ui-particles/commit/d5bd7e9d2568033cb953ab2e206912f8829f7355))

# [7.8.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.7.1...v7.8.0) (2023-06-09)


### Features

* add sync flow prefix for path input ([ea48a83](https://github.com/gravitee-io/gravitee-ui-particles/commit/ea48a83976c0054186b004ac23462188d2c14b1f))

## [7.7.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.7.0...v7.7.1) (2023-06-08)


### Bug Fixes

* add missing method badge ([b916969](https://github.com/gravitee-io/gravitee-ui-particles/commit/b916969c0253e29e25972d565d6efa4113fbb41a))

# [7.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.6.0...v7.7.0) (2023-06-06)


### Bug Fixes

* expose gio.caption-2() ([130f43e](https://github.com/gravitee-io/gravitee-ui-particles/commit/130f43e7d18f3d7f4a6db85495e8bac0a199e19f))
* return plansToUpdate or commonFlow change if some deletion happen ([052a533](https://github.com/gravitee-io/gravitee-ui-particles/commit/052a533cc3bb80e24728b1117316023dd8bbe746))


### Features

* add one output to group them all ([26fe9ec](https://github.com/gravitee-io/gravitee-ui-particles/commit/26fe9eceea3b5ff31e68e3eb53b5c39e92d780a5))
* add phase name and description ([344ffdc](https://github.com/gravitee-io/gravitee-ui-particles/commit/344ffdcecfba6c6a8f7820debee1ec0a89845779))
* add planId into Plan ([b330bfc](https://github.com/gravitee-io/gravitee-ui-particles/commit/b330bfc9c291d7641dcfd3bf6ecdfea9dd524abc))
* add WIP banner ([e44373f](https://github.com/gravitee-io/gravitee-ui-particles/commit/e44373fcb2067eebfdebe33eb5802e07bef0eabf))
* continue impl phase component ([f1c5b98](https://github.com/gravitee-io/gravitee-ui-particles/commit/f1c5b9859ea763beca4734db755c82fb8498e831))
* impl flow details info bar ([6e1ef71](https://github.com/gravitee-io/gravitee-ui-particles/commit/6e1ef710b46cf0392f5636455d97f9c3f468ad1d))
* init some empty component ([4323ef6](https://github.com/gravitee-io/gravitee-ui-particles/commit/4323ef6409509629953af61fa39c9189b57417bd))
* start impl phase for MESSAGE and PROXY api type ([684c667](https://github.com/gravitee-io/gravitee-ui-particles/commit/684c667326f9682728c50dd8623f3aeb2eac0fb4))

# [7.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.5.0...v7.6.0) (2023-06-06)


### Bug Fixes

* consolidate data for proxy story ([88f84b4](https://github.com/gravitee-io/gravitee-ui-particles/commit/88f84b4a9fa9f272512500967fdec865c0bb9a3e))


### Features

* create component for proxy flow form ([7d4a1cb](https://github.com/gravitee-io/gravitee-ui-particles/commit/7d4a1cbc03df1cf3c5ee3a6f55cdb82c0a5be753))
* use proxy or message flow edit dialog depending on api type ([fc89559](https://github.com/gravitee-io/gravitee-ui-particles/commit/fc89559e19586fda12d65d52782fb643c3e3d1ff))

# [7.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.4.0...v7.5.0) (2023-06-02)


### Bug Fixes

* fix height when using SVG icons ([a7e5a95](https://github.com/gravitee-io/gravitee-ui-particles/commit/a7e5a9543a526a9b7e39d448ba25907844fe0796))


### Features

* impl global save button ([6ab35bf](https://github.com/gravitee-io/gravitee-ui-particles/commit/6ab35bf675475c3c25f8586736b5d9eeb4dd80cb))

# [7.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.3.0...v7.4.0) (2023-05-31)


### Bug Fixes

* keep maximum height even when menu is empty ([250def5](https://github.com/gravitee-io/gravitee-ui-particles/commit/250def5a7aefb53e46ca506bc4eae9927c649bcb))


### Features

* add PolicyStudio FlowForm dialog ([90c17d0](https://github.com/gravitee-io/gravitee-ui-particles/commit/90c17d0b7b35ab36497e3b2b292d342b463f0d00))
* impl add flow button into group ([565d179](https://github.com/gravitee-io/gravitee-ui-particles/commit/565d179cea627999a600b59eb0236e38839bc13f))
* impl delete flow button ([eec5000](https://github.com/gravitee-io/gravitee-ui-particles/commit/eec50008ba2e79147d564f76e8d0cb4a344a33c6))
* impl edit flow button ([862b473](https://github.com/gravitee-io/gravitee-ui-particles/commit/862b47393dfd725973c377be8ca8bee12e74c27c))
* impl entrypoints input into flow form dialog ([0c36010](https://github.com/gravitee-io/gravitee-ui-particles/commit/0c3601096e9cb3e49697c95122605e6be41e62f6))
* small improvement ([ed1f116](https://github.com/gravitee-io/gravitee-ui-particles/commit/ed1f116ef6cd571d3ab6682ac2cd5e3214bc8d4c))

# [7.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.2.0...v7.3.0) (2023-05-30)


### Features

* impl infos for path or channel into left menu ([65c8627](https://github.com/gravitee-io/gravitee-ui-particles/commit/65c86271a71939280a36eb297afc665915d02ed5))

# [7.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.1.0...v7.2.0) (2023-05-29)


### Features

* impl flows menu with selection ([2e397f1](https://github.com/gravitee-io/gravitee-ui-particles/commit/2e397f199251f5ed297630c5b91b80b179996fc1))

# [7.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v7.0.0...v7.1.0) (2023-05-26)


### Bug Fixes

* remove quote because it doesn't seem to work for some words ([53aa48a](https://github.com/gravitee-io/gravitee-ui-particles/commit/53aa48a8550510b63419b0bba8ffcb56ae289bef))


### Features

* handle empty flow display ([4ae7e78](https://github.com/gravitee-io/gravitee-ui-particles/commit/4ae7e7886bc0d2b51c4b25a1e48e772ef7190062))
* impl connector info ([4856ad5](https://github.com/gravitee-io/gravitee-ui-particles/commit/4856ad560c83d0c76b55aa01511912d20d3b900e))
* support stroked icon button without text ([cfc85e5](https://github.com/gravitee-io/gravitee-ui-particles/commit/cfc85e53c95f2f7bca7e010fa015f8552210b130))

# [7.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v6.1.0...v7.0.0) (2023-05-25)


### Code Refactoring

* remove deprecated colors ([148bbe5](https://github.com/gravitee-io/gravitee-ui-particles/commit/148bbe5d095e0b77d7294e3cf80e47bcdfe0f6f8))


### BREAKING CHANGES

* removes deprecated colors. To migrate use the following correspondence:

## Neutral color
$mat-neutral-palette (default) -> $mat-dove-palette (darker10)
$mat-neutral-palette (darker) -> $mat-dove-palette (darker70)
$mat-neutral-palette (lighter) -> $mat-dove-palette (default)

## Content color
$mat-content-palette (default) -> $mat-space-palette (lighter40)
$mat-content-palette (darker) -> $mat-space-palette (default),
$mat-content-palette (disabled): $mat-basic-palette (disabled)
$mat-content-palette (lighter) -> $mat-basic-palette (white)

## Decorative color
$mat-decorative-palette (background) -> $mat-dove-palette (default)
$mat-decorative-palette (lighter-background) -> $mat-dove-palette (default)
$mat-decorative-palette (surface) -> $mat-basic-palette (white)
$mat-decorative-palette (divider) -> $mat-dove-palette (darker10)

# [6.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v6.0.0...v6.1.0) (2023-05-25)


### Features

* add universe icon ([a19c6a3](https://github.com/gravitee-io/gravitee-ui-particles/commit/a19c6a3648a49a14be4424901192833ad1dd71e7))

# [6.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.23.0...v6.0.0) (2023-05-25)


### Features

* clean and re init new gio-policy-studio component ([981f4f0](https://github.com/gravitee-io/gravitee-ui-particles/commit/981f4f0519e93eaec8cbde3e95dd7f6cb58bb4d7))
* init first component & models with empty policy studio ([0621a67](https://github.com/gravitee-io/gravitee-ui-particles/commit/0621a6798d9f623cd573b6de6c9f25137e9bfd49))


### BREAKING CHANGES

* The old component for API V1/V2 is removed.
The new one is intended for the API V4. No impact on APIM as all supported
versions have been updated to not use this component anymore.

# [5.23.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.22.0...v5.23.0) (2023-05-24)


### Features

* add `caption-2` font ([6bd177b](https://github.com/gravitee-io/gravitee-ui-particles/commit/6bd177b5705dd075cc582335664659c061329fc6))

# [5.22.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.21.0...v5.22.0) (2023-05-16)


### Features

* impl setDisabledState for form-json-schema component ([1dfde12](https://github.com/gravitee-io/gravitee-ui-particles/commit/1dfde1296d59f6cc9f40e0f9381b19d11d8aa73d))

# [5.21.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.20.1...v5.21.0) (2023-04-18)


### Features

* add new icons: compare, connection, folder-move, message, and rocket ([d9f808a](https://github.com/gravitee-io/gravitee-ui-particles/commit/d9f808ad35572541afac61280257fcb7d946606a))
* improve banner with ui + li element ([e4b2f47](https://github.com/gravitee-io/gravitee-ui-particles/commit/e4b2f473fc12839580bf9b106b8b2c755231e485))
* make monaco editor work with mat-form-field ([8d077d1](https://github.com/gravitee-io/gravitee-ui-particles/commit/8d077d17fb6fcf0a7fbea1cf4ba3c64838b5461c))
* support code editor with json-format ([0abda79](https://github.com/gravitee-io/gravitee-ui-particles/commit/0abda79b4d77cbfe0350a5f1386fef9030806c9b))

## [5.20.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.20.0...v5.20.1) (2023-04-11)


### Bug Fixes

* invalid form-json-schema control on init if needed ([de0f6de](https://github.com/gravitee-io/gravitee-ui-particles/commit/de0f6de470eb8dc16cd782616ba1be7d681fa024))

# [5.20.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.19.1...v5.20.0) (2023-04-05)


### Features

* add an ignore directive for the focus-on-first-invalid directive ([44274ef](https://github.com/gravitee-io/gravitee-ui-particles/commit/44274efe1d77357d06887309589d4ceaccbadc19))
* add simple button to focus on first invalide field in form ([1651f62](https://github.com/gravitee-io/gravitee-ui-particles/commit/1651f623534957a10415c5ff536a8ac9b6470ee8))
* allow to add inner content like button inside save-bar ([5ec437b](https://github.com/gravitee-io/gravitee-ui-particles/commit/5ec437b29eb32867195eccfadf3c550ba214df63))

## [5.19.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.19.0...v5.19.1) (2023-03-28)


### Bug Fixes

* **loader:** export gio-loader in public api ([98aa612](https://github.com/gravitee-io/gravitee-ui-particles/commit/98aa612464b422d239def52caaca4ef917e92f92))

# [5.19.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.18.0...v5.19.0) (2023-03-22)


### Features

* new item gio-loader ([9b8ceaf](https://github.com/gravitee-io/gravitee-ui-particles/commit/9b8ceaffebe2ffa358f46d7d484c023ded54477e))

# [5.18.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.17.1...v5.18.0) (2023-03-17)


### Features

* add static isDisplayable to be able to hide non displayable JsonSchema ([bd890b8](https://github.com/gravitee-io/gravitee-ui-particles/commit/bd890b8f589280e338149e1bb26b108cafc14193))

## [5.17.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.17.0...v5.17.1) (2023-03-16)


### Bug Fixes

* field without type to avoid unnecessary border ([2787c75](https://github.com/gravitee-io/gravitee-ui-particles/commit/2787c751963cf3976eaf4d76d5f5cd41ae2ba669))

# [5.17.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.16.0...v5.17.0) (2023-03-16)


### Features

* add webhook-advanced schema form ([18450e2](https://github.com/gravitee-io/gravitee-ui-particles/commit/18450e2f6a85fa1d10aba9047d36e16ca8f9b383))

# [5.16.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.15.0...v5.16.0) (2023-03-15)


### Features

* add http-proxy schema form ([f019d6f](https://github.com/gravitee-io/gravitee-ui-particles/commit/f019d6f7b9ee20446a75ad895698bd068334b7e8))

# [5.15.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.14.0...v5.15.0) (2023-03-15)


### Bug Fixes

* fix validation and _onChange call ([75ca949](https://github.com/gravitee-io/gravitee-ui-particles/commit/75ca949400821369675415d9e7a7400e0add5f4b))
* remove padding and border for multischema type ([728fff5](https://github.com/gravitee-io/gravitee-ui-particles/commit/728fff5a2ff45a85fcc626494a77a6023605847f))


### Features

* handle textarea & password with JsonSchema format ([00146f0](https://github.com/gravitee-io/gravitee-ui-particles/commit/00146f0f4f91d7c3f5cf2adf2de80bf9b3e2f669))

# [5.14.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.13.0...v5.14.0) (2023-03-13)


### Bug Fixes

* hide objects fields if is empty ([396751b](https://github.com/gravitee-io/gravitee-ui-particles/commit/396751bc2dd5d59410fff79dc607873794f26435))


### Features

* add monaco-editor component to have code editor ([8961aa2](https://github.com/gravitee-io/gravitee-ui-particles/commit/8961aa2d9de6f8cda7a6210ec5b7b758b06af234))

# [5.13.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.12.0...v5.13.0) (2023-03-13)


### Features

* add kafka-advanced schema form ([599010a](https://github.com/gravitee-io/gravitee-ui-particles/commit/599010a01249319939c399a781f562d785d30273))

# [5.12.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.11.0...v5.12.0) (2023-03-13)


### Features

* add form focus invalid directive ([05bf29f](https://github.com/gravitee-io/gravitee-ui-particles/commit/05bf29fa268111d5201eac324bc09aeb0cc886fa))

# [5.11.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.10.0...v5.11.0) (2023-03-08)


### Features

* improve global json schema form style ([5311074](https://github.com/gravitee-io/gravitee-ui-particles/commit/531107452842428d3fd417d7b166a12c9c238c35))
* json-schema - add special headers type component ([965b08a](https://github.com/gravitee-io/gravitee-ui-particles/commit/965b08a62a77d09049147f08faa3c0579ea485d2))
* json-schema - improve style for array type ([223bd12](https://github.com/gravitee-io/gravitee-ui-particles/commit/223bd12c9ad01a46b38fd52b206841cf4426f380))
* use gio-form-slide-toggle to display boolean type ([405cc86](https://github.com/gravitee-io/gravitee-ui-particles/commit/405cc86449be5257c41597d3b487e24839e77c4a))

# [5.10.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.9.0...v5.10.0) (2023-03-07)


### Features

* add gio-form-slide-toggle from apim ([62ca298](https://github.com/gravitee-io/gravitee-ui-particles/commit/62ca2988679248f49b0b67abe9a0a10b25e9899d))

# [5.9.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.8.0...v5.9.0) (2023-03-01)


### Features

* impl ControlValueAccessor for GioFormJsonSchemaComponent ([ca6fa92](https://github.com/gravitee-io/gravitee-ui-particles/commit/ca6fa92d9b0797570cde1664cf5ada78d4f7853e))

# [5.8.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.7.3...v5.8.0) (2023-03-01)


### Features

* improve use of mat-form-field inside table ([aeb025b](https://github.com/gravitee-io/gravitee-ui-particles/commit/aeb025b3943ac5c214e6ab1607475edabd5e7234))

## [5.7.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.7.2...v5.7.3) (2023-02-22)


### Bug Fixes

* add mutltischema type component for GioFormJsonSchemaModule ([f6d4ec1](https://github.com/gravitee-io/gravitee-ui-particles/commit/f6d4ec1601db0653a596b55d7cb46f5bda791f08))

## [5.7.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.7.1...v5.7.2) (2023-02-22)


### Bug Fixes

* **gio-badge:** remove `white-space` attribute to allow user to define it ([cf70f71](https://github.com/gravitee-io/gravitee-ui-particles/commit/cf70f7174c4008aff96aac0ed62809c07105fcac))
* **gio-confirm-dialog:** allow display of multiple white-spaces ([e16179a](https://github.com/gravitee-io/gravitee-ui-particles/commit/e16179a8498f7bfd727f51b6cbdef9be411e85e0))

## [5.7.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.7.0...v5.7.1) (2023-02-16)


### Bug Fixes

* **gio-form-json:** enable writing html in banner title or text ([2bb87f4](https://github.com/gravitee-io/gravitee-ui-particles/commit/2bb87f478152b54239a09e72af4ad181be4dd6ff))

# [5.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.6.0...v5.7.0) (2023-02-15)


### Bug Fixes

* **gio-form-json:** rename selector for null type ([89d927d](https://github.com/gravitee-io/gravitee-ui-particles/commit/89d927da5fa880a0b1e8758022828cd00fafabc2))


### Features

* **gio-form-json:** add banner info for fields with long description ([be99e15](https://github.com/gravitee-io/gravitee-ui-particles/commit/be99e15285332390581746a5b5527e4cac61b59b))

# [5.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.5.0...v5.6.0) (2023-02-13)


### Features

* add select in input story ([4d7ec93](https://github.com/gravitee-io/gravitee-ui-particles/commit/4d7ec93622e1c05c5adac5e1a63b42e71044e3a0))

# [5.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.4.0...v5.5.0) (2023-02-01)


### Features

* add endpoints Story for form-json-schema ([3753790](https://github.com/gravitee-io/gravitee-ui-particles/commit/3753790ff67f337578e200dce36635bcfebf494d))

# [5.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.3.0...v5.4.0) (2023-02-01)


### Features

* export gio-form-json-schema component ([1d331d5](https://github.com/gravitee-io/gravitee-ui-particles/commit/1d331d579807be8f86f50395eaf95805878bec3c))
* **gio-form-json-schema:** add initial value input ([2643176](https://github.com/gravitee-io/gravitee-ui-particles/commit/2643176bafd9a340ffa78339335dee337f1d9888))

# [5.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.2.0...v5.3.0) (2023-01-27)


### Features

* **console:** add endpoint icons to particles icons ([aef71dc](https://github.com/gravitee-io/gravitee-ui-particles/commit/aef71dca26798970779df5646a5f5a95cf2e6dfc))

# [5.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.1.4...v5.2.0) (2023-01-25)


### Features

* add gio-config module with form field appearance ([87161da](https://github.com/gravitee-io/gravitee-ui-particles/commit/87161da5e7eaffb7df81f738aa655ac0437c252a))

## [5.1.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.1.3...v5.1.4) (2023-01-24)


### Bug Fixes

* **mat-form-field:** apply styling on mat form field prefix ([c67fff7](https://github.com/gravitee-io/gravitee-ui-particles/commit/c67fff7b05fbc1e1f6194cf78bc4a2106ed64e52))

## [5.1.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.1.2...v5.1.3) (2023-01-23)


### Bug Fixes

* **gio-breadcrumb:** fix styles ([9dd072b](https://github.com/gravitee-io/gravitee-ui-particles/commit/9dd072b642671ca4cd735c1e238680fc8b796a2e))

## [5.1.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.1.1...v5.1.2) (2023-01-23)


### Bug Fixes

* **submenu:** resolve submenu position when deal with escape key ([72152d9](https://github.com/gravitee-io/gravitee-ui-particles/commit/72152d9e5e10c6775458d87adaed169cccaacd42))

## [5.1.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.1.0...v5.1.1) (2023-01-20)


### Bug Fixes

* **mat-button:** remove duplicate buttons (default and medium) ([c465587](https://github.com/gravitee-io/gravitee-ui-particles/commit/c4655877c3feee6ba219a08272b42d6c492f3427))

# [5.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v5.0.0...v5.1.0) (2023-01-16)


### Features

* init gio-form-json-schema module ([4e34110](https://github.com/gravitee-io/gravitee-ui-particles/commit/4e34110a5944590cf2d3070f6540af3ae1e7c725))

# [5.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.13.0...v5.0.0) (2023-01-12)


### chore

* update to angular 13 ([d7e5bb8](https://github.com/gravitee-io/gravitee-ui-particles/commit/d7e5bb834139c8dc73eac578f231b58a46a55a9c))


### BREAKING CHANGES

* Migrate to Angular 13.3.x

# [4.13.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.12.0...v4.13.0) (2023-01-11)


### Features

* **gio-menu:** add keyboard accessibility in collapse mode ([de5a5c1](https://github.com/gravitee-io/gravitee-ui-particles/commit/de5a5c1e14dae18b668a4344d3d2b7019ea41743))

# [4.12.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.11.1...v4.12.0) (2023-01-06)


### Features

* add gio-breadcrumb component ([098c6ab](https://github.com/gravitee-io/gravitee-ui-particles/commit/098c6ab0c35f9d8c5a6affa5355e577dcf697e97))

## [4.11.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.11.0...v4.11.1) (2022-12-20)


### Bug Fixes

* **gv-menu:** improve overlay menu position ([006a416](https://github.com/gravitee-io/gravitee-ui-particles/commit/006a41602e7bed634b796b6cb66aad9a270270b1))

# [4.11.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.10.6...v4.11.0) (2022-12-16)


### Bug Fixes

* **gio-menu:** resolve submenu position ([eea431d](https://github.com/gravitee-io/gravitee-ui-particles/commit/eea431dd1c6d77688dd1b1bdcc217e3b48c19dc2))


### Features

* **gio-submenu:** add title directive ([dc41ba9](https://github.com/gravitee-io/gravitee-ui-particles/commit/dc41ba95b15046e31f64c25aeb593b3fadc5fefa))

## [4.10.6](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.10.5...v4.10.6) (2022-12-16)


### Bug Fixes

* make menu service singleton ([bf3e8d7](https://github.com/gravitee-io/gravitee-ui-particles/commit/bf3e8d71128bd1a2dc69dd1df12752ec2ee1de33))

## [4.10.5](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.10.4...v4.10.5) (2022-12-14)


### Bug Fixes

* **gio-save-bar:** deal with timer in submit handler ([00f8500](https://github.com/gravitee-io/gravitee-ui-particles/commit/00f85000f7d4b8dabd3ad4cb8fbcdfdaf466e3fb))

## [4.10.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.10.3...v4.10.4) (2022-12-13)


### Bug Fixes

* **gio-save-bar:** deal with timer in submit handler ([8bdaffd](https://github.com/gravitee-io/gravitee-ui-particles/commit/8bdaffd3f68b14a94e0d34148f00b1e94dcae4f8))

## [4.10.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.10.2...v4.10.3) (2022-12-12)


### Bug Fixes

* **colors:** fix tooltip background color ([1cfc757](https://github.com/gravitee-io/gravitee-ui-particles/commit/1cfc75726bfbfd71cd03214d964850bd57e711e0))

## [4.10.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.10.1...v4.10.2) (2022-12-07)


### Bug Fixes

* **gio-menu:** fix menu item border size ([3559b9b](https://github.com/gravitee-io/gravitee-ui-particles/commit/3559b9bb5a9690ff8f2592c7376a4f16df130b45))
* **gio-menu:** make footer items same size when collapsed or expanded ([f1b8309](https://github.com/gravitee-io/gravitee-ui-particles/commit/f1b830958196b08ce6e0b39625a8ee2df0e21044))

## [4.10.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.10.0...v4.10.1) (2022-12-01)


### Bug Fixes

* **gio-save-bar:** prevent multiple submit ([18d9715](https://github.com/gravitee-io/gravitee-ui-particles/commit/18d971569fd16a800c915fc603123bfab01bb875))

# [4.10.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.9.0...v4.10.0) (2022-11-29)


### Features

* add avatar component ([fedd066](https://github.com/gravitee-io/gravitee-ui-particles/commit/fedd06633f775331f1e089b0d6c66f6b1972688a))

# [4.9.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.8.1...v4.9.0) (2022-11-25)


### Features

* **banner:** improve banner with perseverance design ([7207530](https://github.com/gravitee-io/gravitee-ui-particles/commit/7207530c2e3dcaa4feac0fe6faab9d9f494affcb))
* **button:** override button with icon & text ([b33de26](https://github.com/gravitee-io/gravitee-ui-particles/commit/b33de267e9c76865ee986b9a9e992fdc762475c4))
* **link:** add link typography ([6a73797](https://github.com/gravitee-io/gravitee-ui-particles/commit/6a737978e9381e408c2edfaee77633666977bd61))

## [4.8.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.8.0...v4.8.1) (2022-11-23)


### Bug Fixes

* **submenu:** resolve dynamic height ([660bc5e](https://github.com/gravitee-io/gravitee-ui-particles/commit/660bc5e6c610876ec152abd7b1eb809ef1ab3448))

# [4.8.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.7.0...v4.8.0) (2022-11-23)


### Features

* **top-bar:** create a top-bar component ([1e1cc34](https://github.com/gravitee-io/gravitee-ui-particles/commit/1e1cc34c455a73c0d9474ebf6f0f84d9d70696c4))

# [4.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.6.2...v4.7.0) (2022-11-21)


### Features

* add drag indicator icon ([e881412](https://github.com/gravitee-io/gravitee-ui-particles/commit/e881412b9f14e18dab0fa723607b223bee18f750))

## [4.6.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.6.1...v4.6.2) (2022-11-21)


### Bug Fixes

* for disabled form field add set cursor for all inner component ([97937c5](https://github.com/gravitee-io/gravitee-ui-particles/commit/97937c5c713c41d085aac6de3177a244fa8bb002))
* increase default padding to have space for two lines of hint & error bellow the input ([0acd79a](https://github.com/gravitee-io/gravitee-ui-particles/commit/0acd79ac49d34b120e48d5c0cc17c5595ca18223))

## [4.6.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.6.0...v4.6.1) (2022-11-17)


### Bug Fixes

* make sure gio header still disabled after new value ([ded4d32](https://github.com/gravitee-io/gravitee-ui-particles/commit/ded4d3231dc1ff7042e3715d2561d9ecd719e3ea))

# [4.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.5.3...v4.6.0) (2022-11-16)


### Features

* update icons ([4314d2d](https://github.com/gravitee-io/gravitee-ui-particles/commit/4314d2d23095fd248255658ac837e7cc486972dd))

## [4.5.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.5.2...v4.5.3) (2022-11-14)


### Bug Fixes

* improve menu style ([e2c3e89](https://github.com/gravitee-io/gravitee-ui-particles/commit/e2c3e8996f480a61aa9c2b2f49da3c895bf31c46))
* redesign the submenu ([a3928c9](https://github.com/gravitee-io/gravitee-ui-particles/commit/a3928c9bcdef31bb6fb0816061c70fbadb2c9712))

## [4.5.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.5.1...v4.5.2) (2022-11-10)


### Bug Fixes

* **menu:** improve style ([85dd20b](https://github.com/gravitee-io/gravitee-ui-particles/commit/85dd20b549a5d1292a0fd26a8c4b1f3ff44b9dec))
* **menu:** remove the underline from the Env field ([a3c53e1](https://github.com/gravitee-io/gravitee-ui-particles/commit/a3c53e1861dedda848215ee08a129eb8af32cf68))
* **menu:** reset maxHeight on normal mode ([fb36ebb](https://github.com/gravitee-io/gravitee-ui-particles/commit/fb36ebb0dbff2848ad348a147db11d271acefd09))
* **menu:** set z-index only when submenu overlay mode ([6ae3f2b](https://github.com/gravitee-io/gravitee-ui-particles/commit/6ae3f2b2b4b3fe9de6287704dedf29c6f87b4494))

## [4.5.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.5.0...v4.5.1) (2022-11-09)


### Bug Fixes

* **menu:** add hover background on submenu item ([c664e0b](https://github.com/gravitee-io/gravitee-ui-particles/commit/c664e0b26d48b434414fe3ea7aedef79373bbd32))
* **menu:** improve submenu overlay ([bbd544e](https://github.com/gravitee-io/gravitee-ui-particles/commit/bbd544e10713e875b5983e59aab0e5771d52de1d))

# [4.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.4.0...v4.5.0) (2022-11-08)


### Features

* **menu:** implement keyboard nav ([f550275](https://github.com/gravitee-io/gravitee-ui-particles/commit/f5502753a641771387a0d284c2c9319d0875a4a0))

# [4.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.3.0...v4.4.0) (2022-11-08)


### Features

* **menu:** improve the reduce mode ([b2cb7a3](https://github.com/gravitee-io/gravitee-ui-particles/commit/b2cb7a31ac40b95f9b76987445e574342118da89))

# [4.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.2.0...v4.3.0) (2022-11-04)


### Features

* improve banner to have optional body ([60f4b39](https://github.com/gravitee-io/gravitee-ui-particles/commit/60f4b3983d0076920916059d7cd5da9864ce7fb4))

# [4.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.1.0...v4.2.0) (2022-11-03)


### Bug Fixes

* allows to interact with elements under the sticky save-bar ([0443019](https://github.com/gravitee-io/gravitee-ui-particles/commit/044301932d8bcaee011d9a859bec80b548ed3941))


### Features

* add dark theme for material ([7530ed0](https://github.com/gravitee-io/gravitee-ui-particles/commit/7530ed0c3dde676d9ede1dcb5d690d68a116e70e))
* add menu component ([7379d91](https://github.com/gravitee-io/gravitee-ui-particles/commit/7379d915e9c55b57ba75ea50e2017216587cf2cd))
* add submenu component ([8b1d642](https://github.com/gravitee-io/gravitee-ui-particles/commit/8b1d6422b13b447c4c7f8ef998deac2e06276f42))

# [4.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v4.0.0...v4.1.0) (2022-11-02)


### Bug Fixes

* add padding to avoid label overflow glyph ([962f2b1](https://github.com/gravitee-io/gravitee-ui-particles/commit/962f2b1879e6426cfb6ead9d7510f60b17094c84))


### Features

* add label for form file picker component ([1029fb7](https://github.com/gravitee-io/gravitee-ui-particles/commit/1029fb71f51791795f612485d7169d3d1f36838b))

# [4.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.14.2...v4.0.0) (2022-10-27)


### Features

* udpate all colors with perseverance ([caf9d1c](https://github.com/gravitee-io/gravitee-ui-particles/commit/caf9d1cf0a163e84859fd3be99f5d6f34257e888))


### BREAKING CHANGES

* colors are updated with perseverance design

## [3.14.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.14.1...v3.14.2) (2022-10-26)


### Bug Fixes

* update icons ([0b272d9](https://github.com/gravitee-io/gravitee-ui-particles/commit/0b272d9a1b005751716245135199819772748962))

## [3.14.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.14.0...v3.14.1) (2022-10-20)


### Bug Fixes

* add usefull icons ([2bb7555](https://github.com/gravitee-io/gravitee-ui-particles/commit/2bb755544d906c3560e145d8b554b82bb26727ee))

# [3.14.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.13.2...v3.14.0) (2022-10-20)


### Features

* improve gio-form-file-picker ([695de08](https://github.com/gravitee-io/gravitee-ui-particles/commit/695de086a6ff0894e55efdb58aa4bfb7559d6e4f))

## [3.13.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.13.1...v3.13.2) (2022-10-19)


### Bug Fixes

* add usefull icons ([8c62326](https://github.com/gravitee-io/gravitee-ui-particles/commit/8c623265ec9b7d66cccc30134df6895cf39bf15a))
* avoid opening system file picker to trigger control emit value ([d8fc16e](https://github.com/gravitee-io/gravitee-ui-particles/commit/d8fc16e68f1816bc9c0143030895b62906e8ba9d))

## [3.13.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.13.0...v3.13.1) (2022-10-17)


### Bug Fixes

* add icons for dialog component ([8381972](https://github.com/gravitee-io/gravitee-ui-particles/commit/83819727be28662d4a6f3a348d3b732b1ed9f2f7))

# [3.13.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.12.0...v3.13.0) (2022-10-14)


### Features

* add `data-testid` for e2e test ([632c46b](https://github.com/gravitee-io/gravitee-ui-particles/commit/632c46bec517949b053ab4b4269ceb7061c10232))
* add confirm and validate dialog component ([957046e](https://github.com/gravitee-io/gravitee-ui-particles/commit/957046e93cdef95bc85ff7d87298909d2ef0bc48))

# [3.12.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.11.1...v3.12.0) (2022-10-13)


### Features

* **banner:** update icons ([c5823c3](https://github.com/gravitee-io/gravitee-ui-particles/commit/c5823c3c6fec0f24b5de63ef115073b96ed14867))
* udpate icons ([aa9dc3a](https://github.com/gravitee-io/gravitee-ui-particles/commit/aa9dc3a015ab5e929d8a82b1dae0d53ae86f9af6))

## [3.11.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.11.0...v3.11.1) (2022-10-11)


### Bug Fixes

* export sub component in GioFormFilePicker ([7e3ae4e](https://github.com/gravitee-io/gravitee-ui-particles/commit/7e3ae4e9878cda31c1326d326c6ec16a7ac51c3b))

# [3.11.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.10.0...v3.11.0) (2022-10-10)


### Features

* add file picker component ([6604d4b](https://github.com/gravitee-io/gravitee-ui-particles/commit/6604d4baeebd449c2ee8e63290d70f3fe7d6fcee))

# [3.10.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.9.0...v3.10.0) (2022-09-16)


### Features

* **ps:** add readonly input ([94dac9d](https://github.com/gravitee-io/gravitee-ui-particles/commit/94dac9db4dc7963dc80bfe596af7db772a4fa2df))

# [3.9.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.8.0...v3.9.0) (2022-09-16)


### Features

* add disable state for gio-form-headers compo ([a9aab96](https://github.com/gravitee-io/gravitee-ui-particles/commit/a9aab96fda73fcf17743d7ee59ec8a01c6848048))

# [3.8.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.7.0...v3.8.0) (2022-09-15)


### Features

* **angular:** add simple addHeader to GioFormHeadersHarness ([eb38da2](https://github.com/gravitee-io/gravitee-ui-particles/commit/eb38da249230d275702a427bcb199b35120bd5db))

# [3.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.6.1...v3.7.0) (2022-09-12)


### Features

* **angular:** add isDisabled() to GioFormTagsInputHarness ([e0b64c4](https://github.com/gravitee-io/gravitee-ui-particles/commit/e0b64c4ad0cfbb840d9974457e53565d70c3cec3))

## [3.6.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.6.0...v3.6.1) (2022-09-06)


### Bug Fixes

* **banner:** change text color to darker for accessibility ([bc5dfc1](https://github.com/gravitee-io/gravitee-ui-particles/commit/bc5dfc137b3b28b938103efb20a02495d2d1f3e6))

# [3.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.5.2...v3.6.0) (2022-08-30)


### Features

* add kubernetes icon ([c20a5a9](https://github.com/gravitee-io/gravitee-ui-particles/commit/c20a5a9bcc13218f10377580cf70e54de58b5c90))

## [3.5.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.5.1...v3.5.2) (2022-06-29)


### Bug Fixes

* **pendo:** make injectors public ([f4e257a](https://github.com/gravitee-io/gravitee-ui-particles/commit/f4e257a07fd06c5a7b4bfabb12ef8fd367b9933a))

## [3.5.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.5.0...v3.5.1) (2022-06-16)


### Bug Fixes

* reword flow-mode into flow_mode ([fc6b2e9](https://github.com/gravitee-io/gravitee-ui-particles/commit/fc6b2e9225a49ebdc615ab0eeb80a464a6d8de0b))

# [3.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.4.0...v3.5.0) (2022-06-09)


### Features

* create new ui-analytics with pendo module ([67739bc](https://github.com/gravitee-io/gravitee-ui-particles/commit/67739bc9f85de239a2e818dd419b3d28bd754e97))

# [3.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.3.1...v3.4.0) (2022-04-13)


### Features

* add autocomplete options for gio-form-tags ([7e29fb9](https://github.com/gravitee-io/gravitee-ui-particles/commit/7e29fb964dc54469ca2f904364f1f2cb8d969066))

## [3.3.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.3.0...v3.3.1) (2022-03-22)


### Bug Fixes

* **banner:** remove extra info text in info banner ([b709841](https://github.com/gravitee-io/gravitee-ui-particles/commit/b70984129961339d2194750c3bf64694b6c41a1e))

# [3.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.2.0...v3.3.0) (2022-03-18)


### Features

* add gio-confirm-dialog component ([c2eaea2](https://github.com/gravitee-io/gravitee-ui-particles/commit/c2eaea2de12d47076ed9a5705a81630751b064fa))

# [3.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.1.0...v3.2.0) (2022-03-18)


### Features

* add cursor not allowed on disabled form field ([09c1935](https://github.com/gravitee-io/gravitee-ui-particles/commit/09c193503ed2903266e79c8e64fb89fc5f3c82ce))

# [3.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.0.1...v3.1.0) (2022-03-17)


### Features

* **banner:** update style to match the new design ([acf286e](https://github.com/gravitee-io/gravitee-ui-particles/commit/acf286efd1f5783a0df44464325888026aa148c8))

## [3.0.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v3.0.0...v3.0.1) (2022-03-16)


### Bug Fixes

* use default color and not the contrast color for content palette ([0a447e9](https://github.com/gravitee-io/gravitee-ui-particles/commit/0a447e9536e344b270a00d5b4f2d76d010ead4b8))

# [3.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.11.0...v3.0.0) (2022-03-15)


### Features

* update mat palette colors ([2c8b19e](https://github.com/gravitee-io/gravitee-ui-particles/commit/2c8b19e357198c3628924ea54d662a19de7cc170))


### BREAKING CHANGES

* update of mat palette colors

# [2.11.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.10.2...v2.11.0) (2022-03-15)


### Features

* override mat-button style ([ffccf30](https://github.com/gravitee-io/gravitee-ui-particles/commit/ffccf307017f001ecda5ec9f12643f8fef292a80))

## [2.10.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.10.1...v2.10.2) (2022-03-15)


### Bug Fixes

* add missing icons ([eefe0e1](https://github.com/gravitee-io/gravitee-ui-particles/commit/eefe0e16d936763c4bca93cd444d6b6f09d207fa))

## [2.10.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.10.0...v2.10.1) (2022-03-11)


### Bug Fixes

* **form-headers:** filter suggestions with header name ([ee70a20](https://github.com/gravitee-io/gravitee-ui-particles/commit/ee70a2032d2e1c1f238e5e0974a5027e374bafa8)), closes [gravitee-io#7149](https://github.com/gravitee-io/issues/7149)

# [2.10.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.9.1...v2.10.0) (2022-03-09)


### Features

* **form-headers:** add suggestions for header names ([cd5e099](https://github.com/gravitee-io/gravitee-ui-particles/commit/cd5e099b1c59c9ee8c3c5b2d34d92c28e929002c))
* **form-headers:** display delete btn on row hover ([4be9d1d](https://github.com/gravitee-io/gravitee-ui-particles/commit/4be9d1ddc3668f6ec95d2a770fc12adeb8dd3abf))
* **form-headers:** improve usability with long text ([3244e0f](https://github.com/gravitee-io/gravitee-ui-particles/commit/3244e0ffcae5a789ae1ddb9eea48d9146db66223))
* **mat-option:** override theme with gravitee design ([1fa8636](https://github.com/gravitee-io/gravitee-ui-particles/commit/1fa86368d9e1c5f2ae76d5abed014b09aa8a29b3))

## [2.9.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.9.0...v2.9.1) (2022-03-08)


### Bug Fixes

* add missing icons ([fea3a1b](https://github.com/gravitee-io/gravitee-ui-particles/commit/fea3a1bb70c83046f609493e628d52c753b180f8))

# [2.9.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.8.2...v2.9.0) (2022-03-07)


### Features

* impl form headers step 1 ([3ce95e2](https://github.com/gravitee-io/gravitee-ui-particles/commit/3ce95e24feed0b75ccb416e3684fb4a906dac822))
* improve style for form-header to make it smaller in height ([0d60670](https://github.com/gravitee-io/gravitee-ui-particles/commit/0d60670303185d0ebeec3d08d36283f68e14bedd))
* make gio form headers public ([25170a2](https://github.com/gravitee-io/gravitee-ui-particles/commit/25170a26cb307532823dbfcb9f1d38687870ab7a))

## [2.8.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.8.1...v2.8.2) (2022-03-02)


### Bug Fixes

* set h5 bottom-margin to gio default ([e777e81](https://github.com/gravitee-io/gravitee-ui-particles/commit/e777e81e52fb7ad332dcd38e38bd07bb4d394972))

## [2.8.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.8.0...v2.8.1) (2022-02-24)


### Bug Fixes

* add form-tags-input to public api ([4096e40](https://github.com/gravitee-io/gravitee-ui-particles/commit/4096e40ef61d3bf64b25242540d0ec864b7ef3a0))

# [2.8.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.7.0...v2.8.0) (2022-02-24)


### Features

* add form-tags-input component ([261dc74](https://github.com/gravitee-io/gravitee-ui-particles/commit/261dc74534910b49d702bed8d92d372dbd222a7d))

# [2.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.6.2...v2.7.0) (2022-02-17)


### Features

* update design of the save bar to match new mockup ([299fb56](https://github.com/gravitee-io/gravitee-ui-particles/commit/299fb568c600f786602a21d3b38fb132832296dc))

## [2.6.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.6.1...v2.6.2) (2022-02-15)


### Bug Fixes

* update colors of OPTION, TRACE and HEAD methods ([b3fdb6f](https://github.com/gravitee-io/gravitee-ui-particles/commit/b3fdb6f4b4c8d2b4fd0b37c6482aec764339ddd7))

## [2.6.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.6.0...v2.6.1) (2022-02-15)


### Bug Fixes

* remove unused icons + add color customization ([85eefa4](https://github.com/gravitee-io/gravitee-ui-particles/commit/85eefa4b20b7db0b7e0441a44ad1bacc67c2f37a))

# [2.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.5.0...v2.6.0) (2022-02-14)


### Features

* add method badge CSS classes ([ae67d47](https://github.com/gravitee-io/gravitee-ui-particles/commit/ae67d471b28cb57ec29e381c9118b3ac294ac9db))
* export MatIconModule in GioIconsModule ([8b8f498](https://github.com/gravitee-io/gravitee-ui-particles/commit/8b8f4987348c873c91fc6b34575c72343f8614d1))
* update Badges with the new design ([d316738](https://github.com/gravitee-io/gravitee-ui-particles/commit/d316738f18a8c2e00303b5d7ee9906be975b57b8))

# [2.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.4.0...v2.5.0) (2022-02-14)


### Features

* **mat-tabs:** override material to remove tabs label min-width ([27e97be](https://github.com/gravitee-io/gravitee-ui-particles/commit/27e97bec1da650653ba4a9216c6d99decdce6c65))

# [2.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.3.0...v2.4.0) (2022-02-11)


### Features

* **gio-save-bar:** add possibility to override default css ([e9d88c5](https://github.com/gravitee-io/gravitee-ui-particles/commit/e9d88c55b0b232955fcf15498280edfd384c47d8))

# [2.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.2.0...v2.3.0) (2022-02-10)


### Features

* add gio-table-light component ([58b84fa](https://github.com/gravitee-io/gravitee-ui-particles/commit/58b84faafee4f168cd5c1e9e63aaa8ccc7a8b740))

# [2.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.1.1...v2.2.0) (2022-01-28)


### Bug Fixes

* remove css var `--gv-policy-studio--h` ([2be4f2f](https://github.com/gravitee-io/gravitee-ui-particles/commit/2be4f2f458b540e061adcb4286552bd3688d2fa6))


### Features

* add tabId and hideTab Input ([481ee75](https://github.com/gravitee-io/gravitee-ui-particles/commit/481ee7570e07e338f52b21b8a528609b5acaa8b3))

## [2.1.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.1.0...v2.1.1) (2022-01-27)


### Bug Fixes

* export GioIconsModule ([973896a](https://github.com/gravitee-io/gravitee-ui-particles/commit/973896a2e0f8ef34631ea68b785c73a3ec9ea70e))

# [2.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.0.2...v2.1.0) (2022-01-26)


### Bug Fixes

* disabled color value in content palette ([4b53c84](https://github.com/gravitee-io/gravitee-ui-particles/commit/4b53c84609c32e362c9087a525dc7e7fffe6c02b))


### Features

* add GioIconsModule ([a02f701](https://github.com/gravitee-io/gravitee-ui-particles/commit/a02f701c06661bd1e683aae1f69c718b11ef7032))
* add lighter color to content palette ([c14f80c](https://github.com/gravitee-io/gravitee-ui-particles/commit/c14f80ce33f5f6bb87a1dd2ec6dbf8bcf061ff15))
* change typography level with last figma values ([3bec744](https://github.com/gravitee-io/gravitee-ui-particles/commit/3bec744d214400f7bd9f6bb2a96e839fd037b72c))

## [2.0.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.0.1...v2.0.2) (2022-01-25)


### Bug Fixes

* angular 13.x error with color not exist in palette ([c2e25c3](https://github.com/gravitee-io/gravitee-ui-particles/commit/c2e25c3a7cf6d8b841f374cb7260cab04fd9afa5))

## [2.0.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v2.0.0...v2.0.1) (2022-01-25)


### Bug Fixes

* manage mat-content-palette like a special palette ([229d8d1](https://github.com/gravitee-io/gravitee-ui-particles/commit/229d8d1074c1e489f56ab443425ca538de703f41))

# [2.0.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.7.0...v2.0.0) (2022-01-24)


### Bug Fixes

* add right typo and background to storybook ([efae5db](https://github.com/gravitee-io/gravitee-ui-particles/commit/efae5db6f6c41e5ea5879ad4434549b8bf106dc8))


### Features

* add gio-code for simple code with right typo ([23628fd](https://github.com/gravitee-io/gravitee-ui-particles/commit/23628fd211835eadffdc58c5c087ab2aee8acc24))
* config and add new fonts and typography ([1f668a8](https://github.com/gravitee-io/gravitee-ui-particles/commit/1f668a8eb31ff737f5f287ff4457d40433203e37))
* replace inter font by golos-ui ([93634da](https://github.com/gravitee-io/gravitee-ui-particles/commit/93634dab588ae5510b72d780d9c7d2ad01c597ee))
* self hosted fonts used by design system ([1c42a7c](https://github.com/gravitee-io/gravitee-ui-particles/commit/1c42a7ceea9dd62ecbee9f98feb39befd4c294e4))
* update all colors to match the new design token ([f32066a](https://github.com/gravitee-io/gravitee-ui-particles/commit/f32066ab68b07da1fd5107e5cb6135d6fe986f08))


### BREAKING CHANGES

* - `$mat-info-palette` is deleted. Use `$mat-accent-palette` instead.
- all `light, medium, dark` color name are changed to `lighter, default, darker` to avoid color
name duplication

# [1.7.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.6.0...v1.7.0) (2022-01-21)


### Features

* add policy studio `hasPlan` Input and `debug` Output ([ffb2825](https://github.com/gravitee-io/gravitee-ui-particles/commit/ffb2825f40c79adac1c70bdea4bab3a5e2371094))

# [1.6.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.5.0...v1.6.0) (2022-01-19)


### Bug Fixes

* handle `has conditional steps`with right Input ([69ab516](https://github.com/gravitee-io/gravitee-ui-particles/commit/69ab516f4136229314042ffac0551d42531a86b0))


### Features

* add gio-policy-studio component ([9d471af](https://github.com/gravitee-io/gravitee-ui-particles/commit/9d471af15e4ff6fbf3f2794f3155e428cb4ab316))

# [1.5.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.4.4...v1.5.0) (2022-01-14)


### Features

* generate new ui-policy-studio-angular library ([22818b3](https://github.com/gravitee-io/gravitee-ui-particles/commit/22818b38ff37adc37822841d2c481a8a5f8ce1bb))

## [1.4.4](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.4.3...v1.4.4) (2022-01-10)


### Bug Fixes

* pin colors version to avoid vulnerability ([fbabfbf](https://github.com/gravitee-io/gravitee-ui-particles/commit/fbabfbf28f633f2e48f0998e82834182f4d3dc58)), closes [Marak/colors.js#285](https://github.com/Marak/colors.js/issues/285)

## [1.4.3](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.4.2...v1.4.3) (2021-12-20)


### Bug Fixes

* **deps:** update angular dependencies to v12.2.15 ([0a9a0df](https://github.com/gravitee-io/gravitee-ui-particles/commit/0a9a0dfe6005d9d29adebb2246d6879f752f7959))

## [1.4.2](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.4.1...v1.4.2) (2021-12-01)


### Bug Fixes

* **deps:** pin dependency rxjs to v6.6.7 ([0f63aa7](https://github.com/gravitee-io/gravitee-ui-particles/commit/0f63aa74ea014fb015c64f24c7c57248893d0eea))

## [1.4.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.4.0...v1.4.1) (2021-12-01)


### Bug Fixes

* **deps:** pin dependencies ([6aa68b6](https://github.com/gravitee-io/gravitee-ui-particles/commit/6aa68b69dbda398f5eecd934fc603e48d70f204a))

# [1.4.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.3.1...v1.4.0) (2021-11-19)


### Bug Fixes

* add info palette in color story and fix color key ([1fab5bc](https://github.com/gravitee-io/gravitee-ui-particles/commit/1fab5bc406316407bfe2c1cf972f706a474d10a0))


### Features

* add default margin between two mat-form-field ([e53de15](https://github.com/gravitee-io/gravitee-ui-particles/commit/e53de15a2049323247d2df58e98f0cc94c881b76))

## [1.3.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.3.0...v1.3.1) (2021-11-16)


### Bug Fixes

* **save-bar:** display info message only in update mode ([8ebaa92](https://github.com/gravitee-io/gravitee-ui-particles/commit/8ebaa9222007d565436c8628c9960dc425d6bf43))

# [1.3.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.2.1...v1.3.0) (2021-11-10)


### Bug Fixes

* **badge:** set margin on both sides instead of just left side ([7756fa5](https://github.com/gravitee-io/gravitee-ui-particles/commit/7756fa59176df2d76f4804319bba2791689365b6))


### Features

* add a hover and padding overrides on Mat List ([8c578bb](https://github.com/gravitee-io/gravitee-ui-particles/commit/8c578bb48ac13e69a509541d93743371b2292001))
* **badge:** update badges to match new figma version ([9965aa3](https://github.com/gravitee-io/gravitee-ui-particles/commit/9965aa351250550664e19c0e1fbea40b1a64c595))

## [1.2.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.2.0...v1.2.1) (2021-11-09)


### Bug Fixes

* fix name of mixin exporting all the SCSS components ([6843c0f](https://github.com/gravitee-io/gravitee-ui-particles/commit/6843c0f79ffabe9f452d64ff40003f0cb3e853b8))

# [1.2.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.1.1...v1.2.0) (2021-11-09)


### Features

* create release on npm registry ([7357025](https://github.com/gravitee-io/gravitee-ui-particles/commit/73570252e58e2e0eb66583c4e5e18a1ef12ad262))

## [1.1.1](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.1.0...v1.1.1) (2021-11-05)


### Bug Fixes

* try to make public release ([6716528](https://github.com/gravitee-io/gravitee-ui-particles/commit/6716528989511733bf827a0630bb3b471305a4c9))

# [1.1.0](https://github.com/gravitee-io/gravitee-ui-particles/compare/v1.0.0...v1.1.0) (2021-11-05)


### Features

* add gio banner component ([3ac3d58](https://github.com/gravitee-io/gravitee-ui-particles/commit/3ac3d58f79eccf568a56a52093603e5abd83a9f5))

# 1.0.0 (2021-11-04)


### Bug Fixes

* add styleIncludePaths to allow angular to find `[@use](https://github.com/use) '@angular/material' as mat;` import ([b379905](https://github.com/gravitee-io/gravitee-ui-particles/commit/b3799052dfa4bbe8555aedf17d17bd8e9818b7a6))
* angular testing with jest ([abc015b](https://github.com/gravitee-io/gravitee-ui-particles/commit/abc015bddc68500f83d828d0387b2a324fbc460b))
* create empty node_module for storybook #workaround ([f6ccf2b](https://github.com/gravitee-io/gravitee-ui-particles/commit/f6ccf2b0a6ce308b63ddfd9ba6a661381d9561ae))
* remove @semantic-release/github assets config ([4de0d99](https://github.com/gravitee-io/gravitee-ui-particles/commit/4de0d9955c5d8abaab0be89d4f8a4854f5c3c4a8))
* use github token as NPM_TOKEN to publish on gh repository ([f819ef0](https://github.com/gravitee-io/gravitee-ui-particles/commit/f819ef02fe6b918413321ebdd7d47054787bc0a0))
* use github token as NPM_TOKEN to publish on gh repository ([c02c919](https://github.com/gravitee-io/gravitee-ui-particles/commit/c02c9192ad02f83ff29d69427c713078cdaed0e4))


### Features

* add gio badge scss component ([ff01a62](https://github.com/gravitee-io/gravitee-ui-particles/commit/ff01a6211b36ec9b35974d43fdc6913813ffbb06))
* add gio save bar component ([1b27703](https://github.com/gravitee-io/gravitee-ui-particles/commit/1b27703432eec97bd04da3fa2cf444b834ed25bd))
* add scss inside angular build package ([69d009c](https://github.com/gravitee-io/gravitee-ui-particles/commit/69d009c1faab3ca9395c1bc35ce2c6baf217bedb))
* add styles for angular material and common override ([a47d543](https://github.com/gravitee-io/gravitee-ui-particles/commit/a47d5434b5f2705c42d6fc12bb2285d784515102))
* test release ([826f046](https://github.com/gravitee-io/gravitee-ui-particles/commit/826f0467a66b93eb9a586cf4157f6aa09cccbe21))
