<script lang="ts">
	import { v4 as uuidv4 } from 'uuid';
	import { faker } from '@faker-js/faker';
	import Priority from '$lib/components/Priority.svelte';
	import Progress from '$lib/components/Progress.svelte';
	import { formatDate } from '$lib/utils';

	// Type checking for Tasks
	interface Task {
		readonly id: string;
		name: string;
		priority: string;
		progress: string;
		creator: string;
		dueDate: Date | string;
		readonly dateCreated: Date | string;
	}
	// Table headers
	const headers = ['Id', 'Name', 'Priority', 'Progress', 'Creator', 'Due Date', 'Date Created'];

	// All the predefined tasks
	let tasks = $state<Array<Task>>([
		{
			id: uuidv4(),
			name: 'Compile the agenda',
			priority: 'urgent',
			progress: 'inProgress',
			creator: 'Rich Harris', // Creater of svelte
			dueDate: formatDate(new Date('September 3, 2025')),
			dateCreated: formatDate(new Date(faker.date.recent({ days: 7 })))
		},
		{
			id: uuidv4(),
			name: 'Complete fair parade float',
			priority: 'high',
			progress: 'completed',
			creator: 'Dennis Ritchie', // Creater of C and co-creater of UNIX
			dueDate: formatDate(new Date('July 31, 2025')),
			dateCreated: formatDate(new Date(faker.date.recent({ days: 15 })))
		},
		{
			id: uuidv4(),
			name: 'Plan september meeting',
			priority: 'low',
			progress: 'inProgress',
			creator: 'Linus Torvalds', // Creater of the Linux kernel and git
			dueDate: formatDate(new Date('August 28, 2025')),
			dateCreated: formatDate(new Date(faker.date.recent({ days: 49 })))
		},
		{
			id: uuidv4(),
			name: 'Record book grading',
			priority: 'medium',
			progress: 'notStarted',
			creator: 'James Gosling', // Father of java
			dueDate: formatDate(new Date(faker.date.soon({ days: 32 }))),
			dateCreated: formatDate(new Date(faker.date.recent({ days: 23 })))
		}
	]);

	let selected = $state<Task>();

	// Temporary task info, like middle man info for before it gets added to Tasks
	let task = $state({
		id: '',
		name: '',
		priority: '',
		progress: '',
		creator: '',
		dueDate: '',
		dateCreated: ''
	});

	let prefix = $state('');
	// Fillter for task searches
	const filteredTasks = $derived(
		prefix ? tasks.filter((p) => p.name.toLowerCase().startsWith(prefix)) : tasks
	);

	// Automatically updates the temporary task with the data Currently in the fields
	$effect(() => {
		task = {
			id: selected?.id ?? '',
			name: selected?.name ?? '',
			priority: selected?.priority ?? '',
			progress: selected?.progress ?? '',
			creator: selected?.creator ?? '',
			dueDate: selected?.dueDate ?? '',
			dateCreated: selected?.dateCreated ?? ''
		};
	});

	const createTask = () => {
		tasks.push({
			id: uuidv4(),
			name: task.name,
			priority: task.priority,
			progress: task.progress,
			creator: task.creator,
			dueDate: formatDate(new Date(task.dueDate)),
			dateCreated: new Date()
		});
		clearFields();
	};

	const updateTask = () => {
		const index = tasks.indexOf(selected);
		tasks[index].name = task.name;
		tasks[index].creator = task.creator;
		tasks[index].priority = task.priority;
		tasks[index].progress = task.progress;
		tasks[index].dueDate = task.dueDate;
	};

	const deleteTask = () => {
		tasks = tasks.filter((t) => t.id !== task.id);
		clearFields();
	};

	const clearFields = () => {
		task = {
			id: '',
			name: '',
			priority: '',
			progress: '',
			creator: '',
			dueDate: '',
			dateCreated: ''
		};
	};
</script>

<div class="m-4 w-full pr-15">
	<div class="flex flex-row content-center items-center">
		<div class="flex-1"></div>
		<!-- Modal open button -->
		<button
			class="btn flex-none btn-primary"
			onclick={document?.getElementById('edit_modal')?.showModal()}>Edit</button
		>
	</div>

	<dialog id="edit_modal" class="modal">
		<div class="modal-box w-10/11 max-w-4xl" id="modal">
			<form method="dialog">
				<button class="btn absolute top-2 right-2 btn-circle btn-ghost btn-sm">✕</button>
			</form>
			<div class="flex flex-row justify-around">
				<div class="flex flex-col">
					<div>
						<label class="floating-label">
							<span>Filter Task:</span>
							<input type="text" bind:value={prefix} placeholder="Filter" class="input input-md" />
						</label>
					</div>

					<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
						<legend class="fieldset-legend">Tasks</legend>
						<label>
							<span class="sr-only">Tasks:</span>
							<!-- Selection panel -->
							<select class="w-full min-w-md text-2xl" bind:value={selected} size="5">
								{#each filteredTasks as task}
									<option value={task}>{task.name}</option>
								{/each}
							</select>
						</label>
					</fieldset>
				</div>

				<div class="mx-4 flex flex-col gap-2">
					<!-- Input fields -->
					<fieldset class="fieldset">
						<legend class="fieldset-legend">Task Name</legend>
						<input type="text" class="input" placeholder="Type here" bind:value={task.name} />
					</fieldset>
					<fieldset class="fieldset">
						<legend class="fieldset-legend">Your Name</legend>
						<input type="text" class="input" placeholder="Type here" bind:value={task.creator} />
					</fieldset>
					<fieldset class="fieldset">
						<legend class="fieldset-legend">Priority</legend>
						<select class="select" bind:value={task.priority}>
							<option disabled selected>Pick a priority</option>
							<option value="low">Low</option>
							<option value="medium">Medium</option>
							<option value="high">High</option>
							<option value="urgent">Urgent</option>
						</select>
					</fieldset>
					<fieldset class="fieldset">
						<legend class="fieldset-legend">Progress</legend>
						<select class="select" bind:value={task.progress}>
							<option disabled selected>Pick a progress</option>
							<option value="notStarted">Not Started</option>
							<option value="inProgress">In Progress</option>
							<option value="completed">Completed</option>
						</select>
					</fieldset>
					<fieldset class="fieldset">
						<legend class="fieldset-legend">Pick a due date</legend>
						<input type="date" class="input" bind:value={task.dueDate} />
					</fieldset>
				</div>
			</div>
			<!-- Action buttons -->
			<div class="m-3 flex flex-row gap-4">
				<button class="btn btn-success" onclick={createTask}>Create</button>
				<button class="btn btn-info" onclick={updateTask}>Update</button>
				<button class="btn btn-error" onclick={deleteTask}>Delete</button>
				<button class="btn btn-primary" onclick={clearFields}>Clear</button>
			</div>
		</div>
	</dialog>
	<!-- Tasks Table -->
	<div class="m-2 w-full rounded-box border border-base-content/12 bg-base-100">
		<table class="table table-auto text-lg">
			<thead>
				<tr>
					{#each headers as header}
						<th>{header}</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each tasks as task}
					<tr>
						<td
							><label class="swap">
								<input type="checkbox" />
								<div class="swap-on">{task.id}</div>
								<div class="swap-off">Show</div>
							</label></td
						>
						<td>{task.name}</td>
						<td><Priority priority={task.priority} /></td>
						<td><Progress progress={task.progress} /></td>
						<td>{task.creator}</td>
						<td>{task.dueDate}</td>
						<td>{task.dateCreated}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>
