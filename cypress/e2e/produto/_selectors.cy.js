const SELECTORS = {
  MENU_SUPERIOR_HOME: '.active > .nav-link',
  MENU_SUPERIOR_CART: '#cartur',
  MODAL_LOGIN: '#logInModal',
  USER_NAME: '#loginusername',
  PASSWORD: '#loginpassword',
  BTN_SIGN_UP: '#logInModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary',

  CATEGORIA_CELULARES: "[onclick=\"byCat('phone')\"]",
  CATEGORIA_NOTEBOOK: "[onclick=\"byCat('notebook')\"]",
  CATEGORIA_MONITOR: "[onclick=\"byCat('monitor')\"]",
  SELECIONAR_PRODUTO: ".card > .card-block > .card-title > .hrefch",
  BTN_NOVA_PAGINA: "#next2",
  BTN_PAGINA_ANTERIOR: "#prev2",
  BTN_CARROCEL_ANTERIOR: ".carousel-control-next",
  BTN_CARROCEL_PROXIMO:".carousel-control-prev-icon",
  SELECIONAR_PRODUTO_CARROCEL: ".active > .d-block",
  BTN_ADICIONAR_CARRINHO: ".col-sm-12 > .btn",
  BTN_FINALIZAR_COMPRA: ".col-lg-1 > .btn",
  IMAGEM_PRODUTO: ".success > :nth-child(1) > img",
}

export default SELECTORS;