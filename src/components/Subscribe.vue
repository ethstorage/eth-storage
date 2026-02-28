<template>
	<div class="subscribe-div">
		<div class="subscribe-title">Sign Up for EthStorage Updates</div>
		<div class="sib-form" style="text-align: center; background-color: transparent">
			<div id="sib-form-container" class="sib-form-container">
				<!-- 错误提示 -->
				<div
						id="error-message"
						class="sib-form-message-panel"
						style="font-size:16px; text-align:left; font-family:Helvetica, sans-serif; color:#661d1d; background-color:#ffeded; border-radius:3px; border-color:#ff4949; max-width:540px;"
				>
					<div class="sib-form-message-panel__text sib-form-message-panel__text--center">
						<svg viewBox="0 0 512 512" class="sib-icon sib-notification__icon">
							<path d="M256 40c118.621 0 216 96.075 216 216 0 119.291-96.61 216-216 216-119.244 0-216-96.562-216-216 0-119.203 96.602-216 216-216m0-32C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm-11.49 120h22.979c6.823 0 12.274 5.682 11.99 12.5l-7 168c-.268 6.428-5.556 11.5-11.99 11.5h-8.979c-6.433 0-11.722-5.073-11.99-11.5l-7-168c-.283-6.818 5.167-12.5 11.99-12.5zM256 340c-15.464 0-28 12.536-28 28s12.536 28 28 28 28-12.536 28-28-12.536-28-28-28z" />
						</svg>
						<span class="sib-form-message-panel__inner-text">
            Your subscription could not be saved. Please try again.
          </span>
					</div>
				</div>
				<div></div>
				<!-- 成功提示 -->
				<div
						id="success-message"
						class="sib-form-message-panel"
						style="font-size:16px; text-align:left; font-family:Helvetica, sans-serif; color:#085229; background-color:#e7faf0; border-radius:3px; border-color:#13ce66; max-width:540px;"
				>
					<div class="sib-form-message-panel__text sib-form-message-panel__text--center">
						<svg viewBox="0 0 512 512" class="sib-icon sib-notification__icon">
							<path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm0 464c-118.664 0-216-96.055-216-216 0-118.663 96.055-216 216-216 118.664 0 216 96.055 216 216 0 118.663-96.055 216-216 216zm141.63-274.961L217.15 376.071c-4.705 4.667-12.303 4.637-16.97-.068l-85.878-86.572c-4.667-4.705-4.637-12.303.068-16.97l8.52-8.451c4.705-4.667 12.303-4.637 16.97.068l68.976 69.533 163.441-162.13c4.705-4.667 12.303-4.637 16.97.068l8.451 8.52c4.668 4.705 4.637 12.303-.068 16.97z" />
						</svg>
						<span class="sib-form-message-panel__inner-text">
            Your subscription has been successful.
          </span>
					</div>
				</div>
				<div></div>

				<!-- from body -->
				<div id="sib-container" class="sib-container--large sib-container--vertical">
					<form
							id="sib-form"
							method="POST"
							action="https://1d603ab0.sibforms.com/serve/MUIFAJAn-v6ScxSHYBEDhL1NsW-cRSJCSN4QeZJlyoJ2T1Y6p0Nd0QPAlcUguoT5IMXqmLHingrehZuHxSkZi99kZBLPkdnnFjQL2Wn4lSPdtA5REjrLtbviCOw-Xeqh6pJJyFP4uWkW1Qio8ZrO4jFFfVQAsjZaEsPQ3P2vbbhfJ2WiORbhfaOTEXuBzgKq6w0VLZU-vTVLliwu"
							data-type="subscription"
					>
						<div class="sib-input sib-form-block">
							<div class="form__entry entry_block">
								<div class="form__label-row">
									<div class="entry__field">
										<input
												class="input"
												type="text"
												id="EMAIL"
												name="EMAIL"
												autocomplete="off"
												placeholder="EMAIL"
												data-required="true"
												required
										/>
									</div>
								</div>
								<label
										class="entry__error entry__error--primary"
										style="font-size:16px; text-align:left; font-family:Helvetica, sans-serif; color:#661d1d; background-color:#ffeded; border-radius:3px; border-color:#ff4949;"
								></label>
							</div>
						</div>
						<div class="sub-captcha-layout">
							<div class="sib-captcha sib-form-block">
								<div class="form__entry entry_block">
									<div class="form__label-row">
										<div
												class="g-recaptcha sib-visible-recaptcha"
												id="sib-captcha"
												data-sitekey="6LcDkncsAAAAAKc4GSD1e9O3axqomTmzaWPGMBPu"
												data-callback="handleCaptchaResponse"
												style="direction:ltr"
										></div>
									</div>
									<label
											class="entry__error entry__error--primary"
											style="font-size:16px; text-align:left; font-family:Helvetica, sans-serif; color:#661d1d; background-color:#ffeded; border-radius:3px; border-color:#ff4949;"
									></label>
								</div>
							</div>
						</div>
						<div class="sub-button_layout">
							<div class="sib-form-block" style="text-align: left">
								<button
										class="sib-form-block__button sib-form-block__button-with-loader"
										form="sib-form"
										type="submit"
								>
									<svg
											class="icon clickable__icon progress-indicator__icon sib-hide-loader-icon"
											viewBox="0 0 512 512"
									>
										<path d="M460.116 373.846l-20.823-12.022c-5.541-3.199-7.54-10.159-4.663-15.874 30.137-59.886 28.343-131.652-5.386-189.946-33.641-58.394-94.896-95.833-161.827-99.676C261.028 55.961 256 50.751 256 44.352V20.309c0-6.904 5.808-12.337 12.703-11.982 83.556 4.306 160.163 50.864 202.11 123.677 42.063 72.696 44.079 162.316 6.031 236.832-3.14 6.148-10.75 8.461-16.728 5.01z"/>
									</svg>
									SUBSCRIBE
								</button>
							</div>
						</div>

						<input type="text" name="email_address_check" value="" class="input--hidden" />
						<input type="hidden" name="locale" value="en" />
					</form>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';

// 设置 Brevo 表单所需的全局变量
window.REQUIRED_CODE_ERROR_MESSAGE = 'Please choose a country code';
window.LOCALE = 'en';
window.EMAIL_INVALID_MESSAGE = window.SMS_INVALID_MESSAGE =
		'The information provided is invalid. Please review the field format and try again.';
window.REQUIRED_ERROR_MESSAGE = 'This field cannot be left blank. ';
window.GENERIC_INVALID_MESSAGE =
		'The information provided is invalid. Please review the field format and try again.';
window.translation = {
	common: {
		selectedList: '{quantity} list selected',
		selectedLists: '{quantity} lists selected',
		selectedOption: '{quantity} selected',
		selectedOptions: '{quantity} selected',
	},
};
window.AUTOHIDE = Boolean(0);

// 定义 reCAPTCHA 全局回调函数（必须为全局，因为 data-callback 调用）
window.handleCaptchaResponse = function () {
	const event = new Event('captchaChange');
	document.getElementById('sib-captcha').dispatchEvent(event);
};

// 标记脚本是否已加载，避免重复加载
let scriptsLoaded = false;

// 动态加载 CSS 或 JS 的辅助函数
function loadLink(href) {
	if (document.querySelector(`link[href="${href}"]`)) return;
	const link = document.createElement('link');
	link.rel = 'stylesheet';
	link.href = href;
	document.head.appendChild(link);
}

function loadScript(src, isAsync = true, isDefer = false) {
	return new Promise((resolve, reject) => {
		if (document.querySelector(`script[src="${src}"]`)) {
			resolve();
			return;
		}
		const script = document.createElement('script');
		script.src = src;
		script.async = isAsync;
		script.defer = isDefer;
		script.onload = () => resolve();
		script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
		document.head.appendChild(script);
	});
}

onMounted(async () => {
	if (scriptsLoaded) return;

	try {
		// 加载 Brevo 表单样式
		loadLink('https://sibforms.com/forms/end-form/build/sib-styles.css');

		// 先加载 reCAPTCHA 脚本，再加载 Brevo 主脚本（保证依赖顺序）
		await loadScript('https://www.google.com/recaptcha/api.js?hl=en', true, false);
		await loadScript('https://sibforms.com/forms/end-form/build/main.js', false, true); // defer 保持原始行为

		scriptsLoaded = true;
	} catch (error) {
		console.error('Failed to load Brevo scripts:', error);
	}
});

onUnmounted(() => {
	// 可选：清理全局回调，但保留以免影响其他实例
	// delete window.handleCaptchaResponse;
});
</script>

<style scoped>
.subscribe-div {
	display: flex;
	flex-flow: column;
	align-items: center;
	justify-content: center;
}
.subscribe-title  {
	color: #FFF;
	text-align: center;
	font-size: 24px;
	font-style: normal;
	font-weight: 700;
	line-height: 24px;
	font-family: Satoshi;
}

.subscribe-div .sib-container--vertical {
	background: transparent !important;
	border: none !important;
	padding: 0 !important;
	max-width: 100% !important;
}
.subscribe-div .sib-form {
	position: relative;
	background: transparent !important;
	padding: 0 !important;
	width: 500px;
	margin-top: 16px;
}

/* input */
.subscribe-div .sib-input {
	padding: 0 !important;
	margin: 0 !important;
	width: 100%;
}
.subscribe-div .entry__field {
	background: #FFFFFF !important;
	border: 2px solid #FFFFFF;
	border-radius: 29px !important;
	box-shadow: none !important;
	width: 100%;
	height: 50px !important;
	padding-left: 10px !important;
	padding-right: 140px !important;
	color: #9588E5 !important;
	font-size: 18px !important;
	font-family: 'Satoshi', sans-serif !important;
	line-height: normal;
	outline: none;
}
.subscribe-div input:-webkit-autofill,
.subscribe-div input:-webkit-autofill:hover,
.subscribe-div input:-webkit-autofill:focus,
.subscribe-div input:-webkit-autofill:active {
	-webkit-box-shadow: 0 0 0 1000px #FFFFFF inset !important;
	box-shadow: 0 0 0 1000px #FFFFFF inset !important;
	-webkit-text-fill-color: #9588E5 !important;
	color: #9588E5 !important;
	background-image: none !important;
	background-color: transparent !important;
	font-family: 'Satoshi', sans-serif !important;
	font-size: 18px !important;
}

/* button */
.subscribe-div .sub-button_layout {
	padding: 0;
	margin: 0;
	position: absolute;
	top: 7px;
	right: 3px;
	z-index: 2;
}
.sub-button_layout .sib-form-block {
	padding: 0 !important;
}
.subscribe-div .sib-form-block__button {
	display: inline-flex !important;
	align-items: center;
	justify-content: center;
	height: 44px !important;
	padding: 0 20px !important;
	color: #FFFFFF !important;
	background: #171F1A !important;
	border-radius: 100px !important;
	border: none !important;
	font-size: 16px !important;
	font-weight: 700 !important;
	font-family: 'Satoshi', sans-serif !important;
	line-height: 17px;
	text-transform: uppercase;
	cursor: pointer;
	transition: background 0.2s;
	white-space: nowrap;
}
.subscribe-div .sib-form-block__button:hover {
	background: rgba(56, 56, 56, 0.9) !important;
}

.subscribe-div .sub-captcha-layout {
	margin: 6px auto 0;
	padding: 0;
	min-height: 78px;
	display: flex;
	justify-content: center;
}

#sib-container input:-ms-input-placeholder {
	text-align: left;
	font-family: Helvetica, sans-serif;
	color: #c0ccda;
}
#sib-container input::placeholder {
	text-align: left;
	font-family: Helvetica, sans-serif;
	color: #c0ccda;
}
#sib-container textarea::placeholder {
	text-align: left;
	font-family: Helvetica, sans-serif;
	color: #c0ccda;
}
#sib-container a {
	text-decoration: underline;
	color: #2bb2fc;
}
</style>
