<template>
	<div class="loader">
		<div class="bar"></div>
		<div class="bar"></div>
		<div class="bar"></div>
	</div>
	</template>
	
	<script setup></script>
	
	<style lang="scss">
	.loader {
		display: flex;
		align-items: center; 
		gap: 4px; 
		justify-content: start;
		height: 22px;
	}
	
	.bar {
		width: 4px;
		height: 22px;
		border-radius: 6px; 
		background-color: #ccc;
		animation: grow 1.2s infinite ease-in-out;
	}
	
	.bar:nth-child(1) {
		animation-delay: 0s;
		background-color: #2771FF; 
	}
	
	.bar:nth-child(2) {
		animation-delay: 0.2s;
	}
	
	.bar:nth-child(3) {
		animation-delay: 0.4s;
	}
	
	@keyframes grow {
		0%, 100% {
			height: 10px;
			background-color: #ccc;
		}
		50% {
			height: 22px; 
			background-color: #2771FF;
		}
	}
	</style>
	