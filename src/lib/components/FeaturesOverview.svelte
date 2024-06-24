<script>
	import {getSections} from "../utils/utils.js";
</script>

<style lang="scss">
	@use '../../css/Variables' as *;

	section
	{
		padding       : 10px 20px;
		color         : $text-primary-color;
		border-radius : 6px;
		background    : $background-secondary-color;
		}
</style>

<slot />

<section class="features container">
	<h2 class=" display-4 mt-2" style="position: relative; left: -5px; bottom: -25px;">Features</h2>
	<div class="grid row g-4 py-5 row-cols-1 row-cols-lg-3">
		<div class="feature col">
			<h3 class="fs-2 shiftJumpIn-onLoad">Services</h3>
			<p class="">
			</p>
			<a class="icon-link shiftJumpIn-onLoad" href="#">
				Call to action
				<svg class="bi">
					<use xlink:href="#chevron-right" />
				</svg>
			</a>
		</div>
		<div class="feature col">
			<h3 class=" fs-2">Products</h3>
			<p class="">
				<feature-2></feature-2>
			</p>
			<br><a class=" icon-link" href="#">
			Call to action
			<svg class="bi">
				<use xlink:href="#chevron-right" />
			</svg>
		</a>
		</div>
		<div class="feature col">
			<h3 class=" fs-2">Courses</h3>
			<p class="">
				<feature-3></feature-3>
			</p>
			<br><a class=" icon-link" href="#">
			Call to action
			<svg class="bi">
				<use xlink:href="#chevron-right" />
			</svg>
		</a>
		</div>
	</div>
</section>
