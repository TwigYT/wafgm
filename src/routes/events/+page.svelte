<script lang="ts">
	import { v4 as uuidv4 } from 'uuid';
	import { faker } from '@faker-js/faker';
	import { formatDate } from '$lib/utils';
	import { CalendarIcon, MapPinIcon } from '@krowten/svelte-heroicons';

	// Event type checking
	interface Event {
		id: string;
		name: string;
		description: string;
		creator: string;
		date: Date | string;
		loc: string;
		dateCreated: Date | string;
	}

	let events = $state<Array<Event>>([
		{
			id: uuidv4(),
			name: 'Computers and Technology Project Meeting',
			description: 'We will be learning about the new state fair rules.',
			creator: 'Rich Harris', // Creater of svelte
			date: 'August 24, 2025',
			loc: 'Eflin house',
			dateCreated: new Date(faker.date.recent({ days: 50 }))
		},
		{
			id: uuidv4(),
			name: 'Club project tour',
			description: 'Meet at the green building at 7 pm.',
			creator: 'Dennis Ritchie',
			date: 'July 31, 2025',
			loc: 'Fair Building',
			dateCreated: new Date(faker.date.recent({ days: 50 }))
		},
		{
			id: uuidv4(),
			name: 'Fair parade',
			description: 'Arrive at 9:30 to walk through the parade with the club.',
			creator: 'Linus Torvalds',
			date: 'August 2, 2025',
			loc: 'Gardner Edgerton High School',
			dateCreated: new Date(faker.date.recent({ days: 50 }))
		}
	]);
</script>

<div class="flex flex-row flex-wrap gap-3 p-3">
	{#each events as event}
		<div class="card w-96 border border-accent-content bg-base-100 shadow-md card-lg">
			<div class="card-body">
				<h2 class="card-title">{event.name}</h2>
				<p>
					{event.description}
				</p>

				<div class="flex flex-col justify-end">
					<div class="flex flex-row content-center gap-1.5">
						<CalendarIcon class="h-7 w-7 text-blue-500" />{event.date}
					</div>
					<div class="flex flex-row content-center gap-1.5">
						<MapPinIcon class="h-7 w-7 text-blue-500" />{event.loc}
					</div>
				</div>
			</div>
		</div>
	{/each}
</div>
