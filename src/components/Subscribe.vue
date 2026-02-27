<template>
	<div class="subscribe-wrapper">
		<div id="sib-form-container" class="sib-form-container">
			<div id="sib-container" class="sib-container--large">
				<div class="subscribe-div">
					<div class="subscribe-title">Sign Up for EthStorage Updates</div>

					<form
							id="sib-form"
							method="POST"
							:action="formAction"
							data-type="subscription"
					>
						<div class="sib-input sib-form-block">
							<div class="sub-layout">
								<el-input
										class="sub-input-inner"
										v-model="subscribeEmail"
										name="EMAIL"
										id="EMAIL"
										type="email"
										placeholder="Email Address"
								></el-input>

								<el-button
										class="sub-button"
										:loading="subscribeProgress"
										type="button"
										@click="handleVueSubmit"
								>
									Subscribe
								</el-button>
							</div>
						</div>

						<div class="sib-captcha sib-form-block">
							<div class="captcha-wrapper">
								<div
										id="sib-captcha"
										class="g-recaptcha"
										:data-sitekey="siteKey"
										data-theme="dark"
								></div>
							</div>
						</div>

						<input type="text" name="email_address_check" value="" style="display:none;">
						<input type="hidden" name="locale" value="en">

						<button type="submit" id="real-submit-btn" style="display:none;">hidden</button>
					</form>

					<div id="success-message" style="display:none;"></div>
					<div id="error-message" style="display:none;">
						<span class="sib-form-message-panel__inner-text"></span>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const subscribeEmail = ref('')
const subscribeProgress = ref(false)
const formAction = "https://1d603ab0.sibforms.com/serve/MUIFAJAn-v6ScxSHYBEDhL1NsW-cRSJCSN4QeZJlyoJ2T1Y6p0Nd0QPAlcUguoT5IMXqmLHingrehZuHxSkZi99kZBLPkdnnFjQL2Wn4lSPdtA5REjrLtbviCOw-Xeqh6pJJyFP4uWkW1Qio8ZrO4jFFfVQAsjZaEsPQ3P2vbbhfJ2WiORbhfaOTEXuBzgKq6w0VLZU-vTVLliwu"
const siteKey = "6LcDkncsAAAAAKc4GSD1e9O3axqomTmzaWPGMBPu"

const handleVueSubmit = () => {
	const reg = /^[0-9a-zA-Z_.-]+[@][0-9a-zA-Z_.-]+([.][a-zA-Z]+){1,2}$/;
	if (!subscribeEmail.value || !reg.test(subscribeEmail.value)) {
		ElMessage.warning('Please enter a valid email address.');
		return;
	}

	if (window.grecaptcha && window.grecaptcha.getResponse().length === 0) {
		ElMessage.warning('Please complete the captcha verification.');
		return;
	}

	subscribeProgress.value = true;
	const realBtn = document.getElementById('real-submit-btn');
	if (realBtn) {
		realBtn.click();
	} else {
		subscribeProgress.value = false;
		ElMessage.error('Form initialization failed. Please refresh.');
	}
}

onMounted(() => {
	window.REQUIRED_ERROR_MESSAGE = "This field is required."
	window.EMAIL_INVALID_MESSAGE = "Invalid email."

	setTimeout(() => {
		const scripts = [
			"https://sibforms.com/forms/end-form/build/main.js",
			"https://www.google.com/recaptcha/api.js?hl=en"
		]
		scripts.forEach(src => {
			const s = document.createElement('script')
			s.src = src; s.defer = true;
			document.head.appendChild(s)
		})
	}, 300)

	const observer = new MutationObserver(() => {
		const successMsg = document.getElementById('success-message')
		const errorMsg = document.getElementById('error-message')

		if (successMsg && getComputedStyle(successMsg).display !== 'none') {
			ElMessage.success('Subscribed successfully!')
			subscribeEmail.value = ''
			subscribeProgress.value = false
			successMsg.style.display = 'none'
			if (window.grecaptcha) window.grecaptcha.reset()
		}

		if (errorMsg && getComputedStyle(errorMsg).display !== 'none') {
			const txt = errorMsg.querySelector('.sib-form-message-panel__inner-text')?.innerText
			ElMessage.error(txt || 'Subscription failed.')
			subscribeProgress.value = false
			errorMsg.style.display = 'none'
		}
	})

	setTimeout(() => {
		const target = document.getElementById('sib-form-container')
		if (target) observer.observe(target, { attributes: true, subtree: true, attributeFilter: ['style'] })
	}, 1000)
})
</script>

<style scoped>
:deep(.sib-container--large) {
	background: transparent !important;
	border: none !important;
	padding: 0 !important;
	box-shadow: none !important;
}

.subscribe-div {
	display: flex;
	flex-flow: column;
	align-items: center;
}

.subscribe-title {
	color: #FFF;
	text-align: center;
	font-size: 24px;
	font-style: normal;
	font-weight: 700;
	line-height: 24px;
	font-family: Satoshi;
}

.sub-layout {
	position: relative;
	width: 500px;
	margin-top: 25px;
	background: #FFFFFF;
	border: 2px solid #FFFFFF;
	border-radius: 29px;
	height: 52px;
	display: flex;
	align-items: center;
}
.sub-input-inner :deep(.el-input__wrapper) {
	background-color: transparent !important;
	border: none;
	box-shadow: none !important;
	width: 100%;
	height: 50px;
}
.sub-input :deep(.el-input__inner) {
	background-color: transparent !important;
	width: 100%;
	height: 50px;
	padding-left: 10px;
	padding-right: 140px;
	color: #9588E5;
	font-size: 18px;
	font-family: Satoshi;
}
.sub-input-inner :deep(input:-webkit-autofill),
.sub-input-inner :deep(input:-webkit-autofill:hover),
.sub-input-inner :deep(input:-webkit-autofill:focus),
.sub-input-inner :deep(input:-webkit-autofill:active) {
	-webkit-box-shadow: 0 0 0px 1000px white inset !important;
	-webkit-text-fill-color: #9588E5 !important;
	transition: background-color 5000s ease-in-out 0s;
}

.sub-button {
	position: absolute !important;
	right: 3px;
	height: 44px;
	background: #171F1A;
	border-radius: 100px;
	color: #FFF;
	text-align: center;
	font-size: 16px;
	font-style: normal;
	font-weight: 700;
	line-height: 17px;
	z-index: 10;
}
.sub-button:focus,
.sub-button:hover {
	color: #FFFFFF;
	background: rgba(56, 56, 56, 0.7);
}

.captcha-wrapper {
	margin-top: 12px;
	display: flex;
	justify-content: center;
	transform: scale(0.9);
	transform-origin: center top;
}

:deep(.entry__error), :deep(.entry__specification), :deep(.sib-form-message-panel) {
	display: none !important;
}
</style>
