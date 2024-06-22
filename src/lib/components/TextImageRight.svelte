<script>
	export let ProfilePicture, Title;
</script>

<style lang="scss">
	@use '../../css/Variables.scss' as var;

	img
	{background-color : var.$background-secondary-color;}

	section /* Additional spacing on top,
            Between HERO and WEB content */
	{
		margin-top  : -100px;
		padding-top : 0;
		color       : var.$text-primary-color;
		@media (width < 921px)
		{
			margin-top : 0;
			}
		}

	section figure /* Container for image */
	{
		overflow      : hidden;
		width         : max-content;
		max-width     : 250px;
		height        : 100%;
		border-radius : 6px;
		aspect-ratio  : 1/1; /* Ensure it is a square */
		@media (width < 992px)
		{
			max-width       : fit-content;
			aspect-ratio    : 2/1;
			object-position : top;
			object-fit      : fill;
			}
		}

	section figure img /* IMG Element */
	{
		width      : 100%;
		height     : 100%;
		object-fit : cover;
		}

	@media (max-width : 992px)
	{
		section figure
		{
			width  : 70%;
			margin : 15px auto;
			}

		section h1, h2, h3, h4, h5, p, a
		{
			text-align : justify;
			}

		}

	@media (max-width : 680px)
	{
		section figure
		{
			width  : 100%;
			margin : 15px auto;
			}

		}
</style>

<section class="container">
	<article class="row align-items-center d-flex justify-content-end">
		<section class="col-lg-8 order-lg-2">
			<div class="about-text">
				<h1 class="display-4 mb-4">{@html Title}</h1> <!-- Changed h2 to h1 for better heading structure -->
				<p>
					<slot name="description" />
				</p>
				<p>
					<slot name="underline" />
				</p>
			</div>
		</section>
		<aside class="col-lg-4 order-lg-2 d-flex justify-content-end">
			<figure>
				<img alt="Profile Picture of [Description]" class="img-fluid not-allowed" src={ProfilePicture}>
				<figcaption>Profile Picture</figcaption>
			</figure>
		</aside>
	</article>
</section>
