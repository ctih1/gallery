<script lang="ts">
    import { browser } from "$app/environment";
    import { onMount, type Snippet } from "svelte";
    import type { HTMLInputAttributes } from "svelte/elements";
    import { fade } from "svelte/transition";
    import { twMerge } from "tailwind-merge";
    import ClearBase from "./ClearBase.svelte";

    let {
        value = $bindable(""),
        element = $bindable<HTMLInputElement>(),
        disablePasting,
        label,
        children,
        ...rest
    }: HTMLInputAttributes & {
        value: any;
        disablePasting?: boolean;
        element?: HTMLInputElement;
        label?: string;
        children?: Snippet;
    } = $props();

    let id = $derived(
        label?.replaceAll(" ", "_").toLowerCase() ||
            (Math.random() * 10000).toString().replace(".", "")
    );

    let hintShown: boolean = $state(false);

    let className = $state("");
    let sliderPercentage = $derived(calculateSliderPercentage(value));
    const sliderBallWidth = 24;
    let ballOffset = $derived(sliderPercentage * sliderBallWidth);

    if (rest.type === "range") {
        className = "min-w-12 min-h-4 accent-sky-600";
    } else if (rest.type === "checkbox") {
        className = "aspect-square w-4 rounded-xl!";
    } else {
        className =
            "min-w-12 transition-[outline] p-1 bg-white/10 outline-gray-700 outline-1 focus:outline-2 focus:outline-sky-600 active:outline-4 rounded-lg";
    }

    function calculateHintStyling(): string {
        const rect = element.getBoundingClientRect();
        const min = Number(element.min);
        const max = Number(element.max);

        const percent = (value - min) / (max - min);
        const res = element.offsetLeft + percent * rect.width;

        return `left: ${res}px; top: ${element.offsetTop - 25}px`;
    }

    function getInputWidth(): number {
        if (!element) return 192;

        return element.getBoundingClientRect().width;
    }

    function calculateSliderPercentage(val: number): number {
        return (val - Number(rest.min)) / (Number(rest.max) - Number(rest.min));
    }

    onMount(() => {
        if (browser) {
            const params = new URLSearchParams(window.location.search);
            const assignedValue = params.get(id);
            if (assignedValue) {
                value = assignedValue;
            }
        }
    });
</script>

{#if rest.type === "range"}
    <div class="h-6 w-1"></div>
{/if}
<div class="flex flex-col">
    {#if children}
        <div class="block">
            {@render children()}
        </div>
    {:else}
        <label for={label + "-input"}>{label}</label>
    {/if}
    {#if rest.type === "range"}
        {#if element !== undefined && hintShown}
            <div transition:fade={{ duration: 300 }}>
                {#key value}
                    <ClearBase
                        styleOverride={calculateHintStyling()}
                        className="min-w-12 max-w-32 w-fit h-6 flex items-center justify-center absolute z-20 pointer-events-none -translate-x-1/2"
                    >
                        <p class="p-0">{value}</p>
                    </ClearBase>
                {/key}
            </div>
        {/if}
        <div class={`grid h-8 ${rest.class ?? "w-64"}`}>
            <div class={`absolute col-1 row-1 h-8 ${rest.class ?? "w-64"}`}>
                <ClearBase
                    styleOverride={`width: ${getInputWidth()}px`}
                    className={`absolute mt-auto mb-auto h-6 bg-white/20 ${rest.class ?? "w-64"}`}
                    ><span></span></ClearBase
                >
                <div
                    class="slider-ball absolute mt-1 h-4 rounded-full bg-white"
                    style={`left: ${Math.min(Math.max(sliderPercentage * getInputWidth() - sliderPercentage * ballOffset * 1.2 + ((sliderBallWidth / 2) * (sliderBallWidth - ballOffset)) / sliderBallWidth / 2, 0), getInputWidth() - sliderBallWidth)}px; width: ${sliderBallWidth}px`}
                ></div>
            </div>
            <input
                ontouchstart={_ => (hintShown = true)}
                onmousedown={_ => (hintShown = true)}
                ontouchend={_ => setTimeout(_ => (hintShown = false), 500)}
                onmouseup={_ => setTimeout(_ => (hintShown = false), 500)}
                onpaste={e => (disablePasting ? e.preventDefault() : "")}
                bind:this={element}
                bind:value
                id={id + "-input"}
                {...rest}
                class={`col-1 row-1 opacity-0 ${rest.class ?? "w-64"}`}
            />
        </div>
    {:else if rest.type === "checkbox"}
        <input
            type="checkbox"
            bind:this={element}
            bind:checked={value}
            id={id + "-input"}
            {...rest}
            class={twMerge(className, rest.class?.toString() ?? "")}
        />
    {:else}
        <input
            ontouchstart={_ => (hintShown = true)}
            onmousedown={_ => (hintShown = true)}
            ontouchend={_ => setTimeout(_ => (hintShown = false), 500)}
            onmouseup={_ => setTimeout(_ => (hintShown = false), 500)}
            onpaste={e => (disablePasting ? e.preventDefault() : "")}
            bind:this={element}
            bind:value
            id={id + "-input"}
            {...rest}
            class={twMerge(className, rest.class?.toString() ?? "")}
        />
    {/if}
</div>
