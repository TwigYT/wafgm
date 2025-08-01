<script lang="ts">
	import '../app.css';

	import { CalendarDaysIcon, ListBulletIcon } from '@krowten/svelte-heroicons';
	import Logo from '$lib/components/Logo.svelte';

	let { children } = $props();
</script>

<div class="drawer-open drawer">
	<input id="my-drawer" type="checkbox" class="drawer-toggle" />
	<div class="drawer-content flex flex-col items-center justify-center">
		<!-- Navbar -->
		<div class="navbar border-b border-base-content/7 bg-base-100 shadow-sm">
			<div class="flex-none">
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<button class="drawer-button btn btn-ghost btn-primary lg:hidden">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						class="inline-block h-5 w-5 stroke-current"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4 6h16M4 12h16M4 18h16"
						></path>
					</svg>
				</button>
			</div>
			<div class="flex-1">
				<a class="btn text-2xl btn-ghost" href="/"></a><Logo /> WAFGM</a>
			</div>
			<div class="flex-none"></div>
		</div>
		<div class="m-4 h-full w-full">
			<!-- Redners the page content -->
			{@render children()}
		</div>
	</div>
	<!-- Sidebar -->
	<div class="drawer-side">
		<label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
		<ul class="menu min-h-full w-60 bg-base-200 p-4 text-2xl text-base-content">
			<!-- Sidebar content here -->
			<li><a href="/tasks"><ListBulletIcon class="h-7 w-7 text-blue-500" />Tasks</a></li>
			<li><a href="/events"><CalendarDaysIcon class="h-7 w-7 text-blue-500" />Events</a></li>
		</ul>
	</div>
</div>
