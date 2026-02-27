<template>
  <div class="footer-div">
    <div class="footer-top">
      <img class="footer-font" src="@/assets/footer-font.svg" />
      <Subscribe />
      <div class="footer-empty"/>
    </div>
    <div class="footer-b">
      <div class="footer-b-text">2024 EthStorage</div>
      <img class="community-icon2" src="@/assets/ethstorage.svg" alt="twitter" />
      <div class="community-layout">
        <img class="community-icon" src="@/assets/twitter.png" alt="twitter" @click.stop="goTwitter"/>
        <img class="community-icon" src="@/assets/discord.png" alt="discord" @click.stop="goDiscord"/>
        <img class="community-icon" src="@/assets/telegram.png" alt="telegram" @click.stop="goTelegram"/>
        <img class="community-icon" src="@/assets/github.png" alt="discord" @click.stop="goGithub"/>
        <img class="community-icon" src="@/assets/medium.png" alt="telegram" @click.stop="goMedium"/>
      </div>
    </div>
  </div>
</template>

<script>
import Subscribe from './Subscribe.vue';

export default {
  name: "FooterPage",
	components: {
		Subscribe,
	},
  methods: {
    goTwitter(){
      window.open('https://twitter.com/EthStorage', "_blank");
    },
    goDiscord(){
      window.open('https://discord.gg/xhCwaMp7ps', "_blank");
    },
    goTelegram(){
      window.open('https://t.me/ethstorage', "_blank");
    },
    goGithub() {
      window.open('https://github.com/ethstorage/', "_blank");
    },
    goMedium() {
      window.open('https://ethstorage.medium.com/', "_blank");
    }
  }
};
</script>

<style scoped>
.footer-div {
  background: #825BF2 url("../assets/footer-bg.webp") no-repeat bottom 0 right 100px;
  background-size: 400px;
}

.footer-top {
  width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  padding-top: 85px;
}

.footer-font {
  width: 265px;
  height: 162px;
}

.footer-empty {
  width: 265px;
  height: 100px;
}

.footer-b {
  padding-bottom: 20px;
  width: 1300px;
  margin: 50px auto 0;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}
.footer-b-text {
  color: #FFF;
  width: 290px;
  text-align: left;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 140%;
  font-family: Satoshi;
}
.community-layout {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
}

.community-icon2 {
  width: 28px;
}

.community-icon {
  margin: auto 15px;
  width: 28px;
  cursor: pointer;
}
 .community-icon:hover {
   opacity: .7;
 }

@media screen and (max-width: 500px) {
  .footer-div {
    background: #825BF2;
  }

  .footer-top {
    width: 100%;
    padding-top: 50px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .footer-font {
    display: none;
  }

  .subscribe-title  {
    font-size: 18px;
  }
  .sub-layout {
    width: 100%;
    margin-top: 20px;
    height: 44px;
  }
	.sub-input :deep(.el-input__inner) {
    height: 44px;
    padding-left: 15px;
    padding-right: 110px;
    font-size: 14px;
  }
  .sub-button {
    right: 1px;
    margin-top: 0px;
    height: 40px;
    font-size: 12px;
  }
  .footer-empty {
    display: none;
  }

  .footer-b {
    width: 92%;
    margin: 60px auto 0;
    padding-bottom: 30px;
  }
  .footer-b-text {
    width: initial;
    font-size: 12px;
  }
  .community-icon2 {
    display: none;
  }
  .community-icon {
    margin: 0;
    padding: 0 8px;
    width: 34px;
  }
}
</style>
