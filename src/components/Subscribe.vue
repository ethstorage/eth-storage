<template>
	<div class="subscribe-div">
		<div class="subscribe-title">Sign Up for EthStorage Updates</div>
		<div class="sib-form" style="text-align: center; background-color: transparent">
			<div id="sib-form-container" class="sib-form-container">
				<!-- error -->
				<div id="error-message" class="sib-form-message-panel">
					<div class="sib-form-message-panel__text sib-form-message-panel__text--center">
						<span class="sib-form-message-panel__inner-text"></span>
					</div>
				</div>
				<div></div>
				<!-- success -->
				<div id="success-message" class="sib-form-message-panel"
				>
					<div class="sib-form-message-panel__text sib-form-message-panel__text--center">
						<span class="sib-form-message-panel__inner-text"></span>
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
								<label class="entry__error entry__error--primary"></label>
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
									<label class="entry__error entry__error--primary"></label>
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
import { ElMessage } from 'element-plus';

window.REQUIRED_CODE_ERROR_MESSAGE = 'Please choose a country code';
window.LOCALE = 'en';
window.EMAIL_INVALID_MESSAGE = window.SMS_INVALID_MESSAGE =
		'The information provided is invalid. Please review the field format and try again.';
window.REQUIRED_ERROR_MESSAGE = 'This field cannot be left blank.';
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
window.handleCaptchaResponse = function () {
	const event = new Event('captchaChange');
	document.getElementById('sib-captcha').dispatchEvent(event);
};

// method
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

// load
loadLink('https://sibforms.com/forms/end-form/build/sib-styles.css');

let scriptsLoaded = false;
async function loadAssets() {
	if (scriptsLoaded) return;

	try {
		await loadScript('https://www.google.com/recaptcha/api.js?hl=en', true, false);
		await loadScript('https://sibforms.com/forms/end-form/build/main.js', false, true);
		scriptsLoaded = true;
	} catch (error) {
		console.error('Failed to load Brevo scripts:', error);
	}
}

let observer = null;
function loadWatch() {
	const errorPanel = document.getElementById('error-message');
	const successPanel = document.getElementById('success-message');
	const fieldErrors = document.querySelectorAll('.subscribe-div .entry__error--primary');
	if (!errorPanel || !successPanel) return;

	observer = new MutationObserver((mutations) => {
		mutations.forEach((mutation) => {
			const target = mutation.target;
			if ((target.id === 'error-message' || target.id === 'success-message') && mutation.attributeName === 'class') {
				const isActive = target.classList.contains('sib-form-message-panel--active');
				if (isActive) {
					if (target.id === 'error-message') {
						ElMessage.error('Subscription failed. Please try again.');
					}
					if (target.id === 'success-message') {
						ElMessage.success('Confirmation email sent! Please check your inbox to complete subscription.');
					}
					target.classList.remove('sib-form-message-panel--active');
				}
			}

			if (target.classList.contains('entry__error--primary') && mutation.attributeName === 'style') {
				const isVisible = target.style.display !== 'none' && window.getComputedStyle(target).display !== 'none';
				if (isVisible) {
					let fieldMessage = '';
					const parent = target.closest('.sib-input, .sib-captcha');
					if (parent?.classList.contains('sib-input')) {
						let errorText = target.innerText.trim();
						if (errorText.includes('blank') || errorText.includes('empty') || errorText === window.REQUIRED_ERROR_MESSAGE) {
							fieldMessage = 'Email address cannot be empty.';
						} else {
							fieldMessage = 'Invalid email format. Please check and try again.';
						}
					} else if (parent?.closest('.sib-captcha')) {
						fieldMessage = 'Please complete the reCAPTCHA verification.';
					} else {
						fieldMessage = target.innerText || 'Validation error';
					}

					ElMessage.warning(fieldMessage);
					target.style.display = 'none';
				}
			}
		})
	});

	observer.observe(errorPanel, {
		attributes: true,
		attributeFilter: ['class']
	});
	observer.observe(successPanel, {
		attributes: true,
		attributeFilter: ['class']
	});

	fieldErrors.forEach((el) => {
		observer.observe(el, {
			attributes: true,
			attributeFilter: ['style']
		});
	});
}

onMounted(async() => {
	await loadAssets();
	loadWatch();
});

onUnmounted(() => {
	observer?.disconnect();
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
.subscribe-div .entry__field input {
	border: none !important;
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

:deep(#error-message),
:deep(#success-message) {
	display: none !important;
}

@media screen and (max-width: 500px) {
	.subscribe-title  {
		font-size: 18px;
	}

	.subscribe-div .sib-form {
		width: 92%;
	}

	.subscribe-div .entry__field {
		height: 44px !important;
		padding-left: 15px !important;
		padding-right: 110px !important;
		font-size: 14px !important;
	}

	.subscribe-div .sub-button_layout {
		top: 6px;
		right: 3px;
	}
	.subscribe-div .sib-form-block__button {
		height: 40px !important;
		padding: 0 20px !important;
		font-size: 12px !important;
	}
}
</style>

<style>
@media screen and (max-width: 500px) {
	.sub-captcha-layout .sub-captcha-layout {
		height: 63px;
	}
	div.g-recaptcha > div[style*="width: 304px"] {
		width: 244px !important;
		height: 63px !important;
		margin: 0 !important;
	}
}
</style>
