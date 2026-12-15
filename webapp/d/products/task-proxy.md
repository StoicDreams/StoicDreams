<webui-data data-page-title="Task Proxy" data-page-subtitle="Scripts, docs, and git, kept with your code" data-page-description="Task Proxy is a desktop app for Windows, Mac, and Linux that keeps docs, scripts, and git controls in your project's repository."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal","href":"/products/proxy-terminal"}'></webui-data>

<webui-pinned-side side-first>

<webui-page-segment slot="side" elevation="10">
<webui-media src="https://www.taskproxy.com/Logo.svg" alt="Task Proxy logo" size="96">

Task Proxy is a lightweight desktop app for managing documentation, scripts, and automations alongside your code. It is built in Rust and runs on Windows, Mac, and Linux.

Its pages and settings live in a `.taskproxy` folder in your project, so your team shares them through git. Secrets stay out of the repository, in your computer's own credential manager.

</webui-media>

<webui-flex class="my-3" justify="center" wrap>
<webui-button theme="primary" start-icon="rocket" href="https://www.taskproxy.com/getting-started">Get Started</webui-button>
<webui-button theme="secondary" start-icon="book-open" href="https://www.taskproxy.com/tutorials">Tutorials</webui-button>
<webui-button theme="shade" start-icon="github" href="https://github.com/StoicDreams/TaskProxyApp">View on GitHub</webui-button>
</webui-flex>

</webui-page-segment>


## See it in action

<webui-page-segment elevation="10">

Review your changes, commit, and sync with your team, all from one window:

<webui-flex align="center" justify="center">
<video controls playsinline preload="none" poster="https://www.taskproxy.com/video/git-commit-sync.webp" style="max-width:100%">
    <source src="https://www.taskproxy.com/video/git-commit-sync.mp4" type="video/mp4">
</video>
</webui-flex>

</webui-page-segment>

## What it does

<webui-side-by-side>
<webui-page-segment elevation="10">

### Git without the command line

See what changed, compare files side by side, write a commit message, and leave out the files you aren't ready to share. Commit, sync, branch, and stash from the Git Controller.

<webui-link href="https://www.taskproxy.com/tutorials/commit-and-sync" icon="code-commit">Commit and Sync tutorial</webui-link>

</webui-page-segment>
<webui-loop-video src="https://www.taskproxy.com/video/loops/git-changes.mp4" poster="https://www.taskproxy.com/video/loops/git-changes.webp" alt="The Git Controller listing four changed files, with the old and new versions of cart.js side by side"></webui-loop-video>
</webui-side-by-side>

<webui-side-by-side>
<webui-loop-video src="https://www.taskproxy.com/video/loops/files-script.mp4" poster="https://www.taskproxy.com/video/loops/files-script.webp" alt="Files with the test script open, Suite set to e2e and Filter set to checkout, and the command it will run"></webui-loop-video>
<webui-page-segment elevation="10">

### Scripts you don't have to remember

Write PowerShell scripts with parameters, and Task Proxy gives each one a form. Run them in a terminal inside the app or in their own window.

<webui-link href="https://www.taskproxy.com/tutorials/run-scripts" icon="terminal">Run Scripts tutorial</webui-link>

</webui-page-segment>
</webui-side-by-side>

<webui-side-by-side>
<webui-page-segment elevation="10">

### Find what is still running

Processes finds the dev servers and other programs you left running, filters them by project, and stops them.

<webui-link href="https://www.taskproxy.com/tutorials/processes" icon="gauge">Processes tutorial</webui-link>

</webui-page-segment>
<webui-loop-video src="https://www.taskproxy.com/video/loops/processes-filter.mp4" poster="https://www.taskproxy.com/video/loops/processes-filter.webp" alt="The Listening preset copied, a Project contains Acme rule added, and saved as Storefront servers, which finds the storefront's dev server"></webui-loop-video>
</webui-side-by-side>

<webui-side-by-side>
<webui-loop-video src="https://www.taskproxy.com/video/loops/page-onboarding.mp4" poster="https://www.taskproxy.com/video/loops/page-onboarding.webp" alt="An onboarding page in Task Proxy, with steps and a run button on each script"></webui-loop-video>
<webui-page-segment elevation="10">

### Team pages

Build onboarding guides, runbooks, and health checks as pages in the repository, with a run button on each script, so anyone on the team can follow them.

<webui-link href="https://www.taskproxy.com/tutorials/team-pages" icon="users">Team Pages tutorial</webui-link>

</webui-page-segment>
</webui-side-by-side>

<webui-side-by-side>
<webui-page-segment elevation="10">

### Project docs

Edit your README and other markdown docs, and preview the rendered page.

<webui-link href="https://www.taskproxy.com/tutorials/docs" icon="book">Project Docs tutorial</webui-link>

</webui-page-segment>
<webui-loop-video src="https://www.taskproxy.com/video/loops/files-markdown.mp4" poster="https://www.taskproxy.com/video/loops/files-markdown.webp" alt="Files with README.md open, a Support section typed at its end, then shown drawn in Preview"></webui-loop-video>
</webui-side-by-side>

<webui-side-by-side>
<webui-loop-video src="https://www.taskproxy.com/video/loops/jira/my-issues.mp4" poster="https://www.taskproxy.com/video/loops/jira/my-issues.webp" alt="My Issues, listing issues with their status, priority, sprint, and story points"></webui-loop-video>
<webui-page-segment elevation="10">

### Plugins

Bring tickets, pull requests, and pipelines into Task Proxy from GitHub, GitLab, Azure DevOps, Jira, and TeamDynamix, with commits linked to tickets and time tracked.

<webui-link href="https://www.taskproxy.com/plugins" icon="puzzle-piece">Browse plugins</webui-link>

</webui-page-segment>
</webui-side-by-side>

<webui-side-by-side>
<webui-page-segment elevation="10">

### Plan with Tasks

Keep the project's problems, solutions, and tasks in the repository, in one list you filter with a click and order by dragging.

<webui-link href="https://www.taskproxy.com/tutorials/tasks" icon="kanban">Plan with Tasks tutorial</webui-link>

</webui-page-segment>
<webui-loop-video src="https://www.taskproxy.com/video/loops/tasks.mp4" poster="https://www.taskproxy.com/video/loops/tasks.webp" alt="The Tasks page showing only problems, one opened beside the list, set In Progress, its Who field written and saved, then a task dragged to the top of the list"></webui-loop-video>
</webui-side-by-side>

<webui-side-by-side>
<webui-loop-video src="https://www.taskproxy.com/video/loops/servers.mp4" poster="https://www.taskproxy.com/video/loops/servers.webp" alt="A server added in Task Proxy with a Restart web command, saved, then run over SSH with its output in Terminals"></webui-loop-video>
<webui-page-segment elevation="10">

### Servers, logs, and databases

Run the commands you use on each server over SSH in a click, follow and search your logs, and run saved queries against each environment's database from a page.

<webui-flex gap="var(--padding)" wrap>
<webui-link href="https://www.taskproxy.com/tutorials/servers" icon="server">Servers tutorial</webui-link>
<webui-link href="https://www.taskproxy.com/tutorials/logs" icon="file_magnifying-glass|bordered">Logs tutorial</webui-link>
<webui-link href="https://www.taskproxy.com/tutorials/databases" icon="database">Databases tutorial</webui-link>
</webui-flex>

</webui-page-segment>
</webui-side-by-side>

<webui-side-by-side>
<webui-page-segment elevation="10">

### Write with AI, and hand off recurring work

Draft commit messages, code reviews, pages, and scripts with Claude, a local model, or your own API key, and check every draft before it is used. Agents take on recurring tasks with only the tools you give them, and ask before they change anything.

<webui-flex gap="var(--padding)" wrap>
<webui-link href="https://www.taskproxy.com/tutorials/ai" icon="sparkles">Write with AI tutorial</webui-link>
<webui-link href="https://www.taskproxy.com/tutorials/agents" icon="robot">Agents tutorial</webui-link>
</webui-flex>

</webui-page-segment>
<webui-loop-video src="https://www.taskproxy.com/video/loops/ai-commit-message.mp4" poster="https://www.taskproxy.com/video/loops/ai-commit-message.webp" alt="The Git Controller writing a commit message with Write with AI from the included changes"></webui-loop-video>
</webui-side-by-side>

<webui-side-by-side>
<webui-loop-video src="https://www.taskproxy.com/video/loops/setup.mp4" poster="https://www.taskproxy.com/video/loops/setup.webp" alt="Task Proxy's Setup page with Node.js on the wrong version and Docker missing, both installed with Install All, then all three requirements ready after Check Again"></webui-loop-video>
<webui-page-segment elevation="10">

### New computers and incidents

List what a project needs and install what's missing from the Setup page in one click. Turn a page into a runbook to walk through an incident step by step, with a record of every run.

<webui-flex gap="var(--padding)" wrap>
<webui-link href="https://www.taskproxy.com/tutorials/setup" icon="laptop">Setup tutorial</webui-link>
<webui-link href="https://www.taskproxy.com/tutorials/runbooks" icon="list-check">Runbooks tutorial</webui-link>
</webui-flex>

</webui-page-segment>
</webui-side-by-side>

<webui-flex justify="center">
<webui-button theme="secondary" start-icon="graduation-cap" href="https://www.taskproxy.com/tutorials">See all the tutorials</webui-button>
</webui-flex>

## Who it's for

<webui-cards card-width="280">
<webui-card name="Teams" avatar="users" link="https://www.taskproxy.com/for-teams">Keep onboarding guides and runbooks in the repository, with steps anyone can run in a click.</webui-card>
<webui-card name="Developers" avatar="code" link="https://www.taskproxy.com/for-developers">Run scripts without remembering their flags, review and commit quickly, and keep tokens out of your scripts.</webui-card>
<webui-card name="Everyone Who Uses Git" avatar="git" link="https://www.taskproxy.com/for-git-users">Writers, designers, and students: see what changed, save a version, and share it, without the command line.</webui-card>
</webui-cards>

</webui-pinned-side>
