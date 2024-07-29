<script>
    export let message, closeLink = '';
    let reportIssueSrc = 'https://github.com/MateuszPodeszwa/Simple-Portfolio/issues/new?assignees=MateuszPodeszwa&labels=bug&projects=&template=bug_report.md&title=Fix+Request+%5B' + message + '%5D';
</script>
<style>
    .alert {
        position      : relative;
        padding       : 1rem 1rem;
        margin-bottom : 60px;
        border        : 1px solid transparent;
        border-radius : 0.25rem;
    }

    div {
        width   : 100%;
        display : block;
        margin  : auto;
    }

    /* Updated styles start here */
    .flex {
        display : flex;
        width   : 100%;
    }

    .alert-body {
        width         : 70%;
        margin-bottom : 4rem; /* Adjusted based on your existing class */
    }

    .alert-footer {
        width           : 30%;
        display         : flex;
        flex-direction  : column;
        justify-content : center; /* Adjust this line if you want to change the vertical alignment */
    }

    /* Ensure buttons fill their container */
    .alert-footer button {
        width : 100%;
    }

    @media (max-width : 768px) {
        .flex {
            flex-direction : column;
        }

        .alert-footer {
            width   : 100% !important;
            display : block !important;
        }
    }
</style>
{#if message}
    <div class="alert alert-danger alert-dismissible fade show" role="alert" aria-description={message}
         aria-label="Error during load">
        <div class="flex">
            <main class="alert-body mb-4">
                <h1 class="alert-heading h4 mb-2">Error during loading data.</h1>
                <p class="mb-1">{message}</p>
            </main>
            <aside class="alert-footer list-group">
                <a href={reportIssueSrc}>
                    <button type="button" class="btn btn-danger mb-2">Report Issue</button>
                </a>
                <div class="flex w-100 gap-1">
                    <a href={closeLink}>
                        <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="alert"
                                aria-label="Close">Close this message
                        </button>
                    </a>
                    <button type="button" class="btn btn-outline-secondary">See documentation
                    </button>
                </div>

            </aside>
        </div>
    </div>
{/if}