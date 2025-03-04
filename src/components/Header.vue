<template>
  <b-navbar class="navbar">
    <template #brand>
      <div class="navbar-logo">
        <img class="navbar-icon" src="@/assets/logo.png" alt="logo">
        <div class="navbar-text">EthStorage</div>
      </div>
    </template>
    <template #start></template>
    <template #end>
      <b-navbar-item
          href="https://blog.ethstorage.io/"
          target="_blank">
        <span class="item-text">Blog<img class="item-arrow" src="@/assets/arrow-right.png"/></span>
      </b-navbar-item>
      <b-navbar-item
          href="https://0x93110da46fedab471a1762d8ac1d5f080b033e6a.3337.w3link.io/0x09d005525602d8164c2f6648eadfb2c19a67b541/dynamic_data_sharding.pdf"
          target="_blank">
        <span class="item-text">Technology<img class="item-arrow" src="@/assets/arrow-right.png"/></span>
      </b-navbar-item>
      <b-navbar-item href="https://docs.ethstorage.io/" target="_blank">
        <span class="item-text item-text2">Documentation<img class="item-arrow" src="@/assets/arrow-right.png"/></span>
      </b-navbar-item>
    </template>
  </b-navbar>
</template>

<style scoped>
.navbar {
  max-width: 1390px;
  height: 52px;
  margin: 20px auto 0;
  padding: 0 25px;
  background: transparent;
}
.navbar-logo {
  display: flex;
  flex-flow: row;
  justify-content: center;
  align-items: center;
}
.navbar-icon {
  height: 50px;
}
.navbar-text {
  font-style: normal;
  font-weight: 590;
  line-height: 37px;
  text-align: center;
  font-size: 23px;
  margin-left: 15px;
  color: #000000 !important;
  font-family: SatoshiBold;
}

.item-text {
  margin: 0 15px;
}
.item-text2 {
  margin: 0 -12px 0 15px ;
}

.item-arrow {
  width: 16px;
  height: 16px;
  margin-left: 7px;
  margin-top: -2px;
}

@media screen and (max-width: 500px) {
  .navbar {
    max-width: 100%;
    padding: 0;
  }
  .navbar-icon {
    margin-left: 15px;
    height: 25px;
  }
  .navbar-text {
    font-size: 14px;
    margin-left: 8px;
  }
  .item-text2 {
    margin: 0 15px;
  }
}
</style>

<style>
.navbar {
  background-color: transparent !important;
}
.navbar-item,
.navbar-link {
  color: #000000 !important;
  border-color: #000000 !important;
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 27px;
  font-family: Satoshi;
}
a.navbar-item:focus-within,
a.navbar-item:hover,
a.navbar-item.is-active,
.router-link-exact-active,
.navbar-item:focus,
.navbar-link:focus,
.navbar-link:focus-within,
.navbar-link:hover,
.navbar-link.is-active {
  filter: opacity(50%);
  background-color: transparent !important;
}
@media screen and (max-width: 500px) {
  .b-pagination {
    margin-bottom: 230px !important;
  }

  .navbar-menu {
    background: #FFFFFF !important;
  }

  .navbar-burger {
    color: black !important;
  }
}
</style>
