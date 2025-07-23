<script lang="ts">
	import '../app.css';

	import { CalendarDaysIcon, ListBulletIcon } from '@krowten/svelte-heroicons';

	let { children } = $props();
</script>

<div class="drawer lg:drawer-open">
	<input id="my-drawer-2" type="checkbox" class="drawer-toggle" />
	<div class="drawer-content flex flex-col items-center justify-center">
		<!-- Page content here -->
		<div class="navbar bg-base-100 shadow-sm">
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
				<a class="btn text-2xl btn-ghost" href="/">GManage</a>
			</div>
			<div class="flex-none">
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<button class="btn btn-square btn-ghost">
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
							d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
						></path>
					</svg>
				</button>
			</div>
		</div>
		<div class="h-full w-full m-4">
			{@render children()}
		</div>
	</div>
	<div class="drawer-side">
		<label for="my-drawer-2" aria-label="close sidebar" class="drawer-overlay"></label>
		<ul class="menu min-h-full w-60 bg-base-200 p-4 text-base-content text-2xl">
			<!-- Sidebar content here -->
			<li><a href="/calendar"><CalendarDaysIcon class="h-7 w-7 text-blue-500" />Calendar</a></li>
			<li><a href="/tasks"><ListBulletIcon class="h-7 w-7 text-blue-500" />Tasks</a></li>
		</ul>
	</div>
</div>
