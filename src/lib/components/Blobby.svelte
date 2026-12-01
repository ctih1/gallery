<script lang="ts">
    import { onDestroy, onMount } from "svelte";
    import type { HTMLAttributes } from "svelte/elements";
    import { twMerge } from "tailwind-merge";

    let {
        amount,
        reusePercentage,
        intervalSeconds,
        sizePercentage,
        ...rest
    }: HTMLAttributes<HTMLDivElement> & {
        amount: number;
        reusePercentage: number;
        intervalSeconds: number;
        sizePercentage: number;
    } = $props();
    let currentGradientValues: [number, number][] = [];

    export function createBlobClip(
        amount: number,
        reusePercentage: number,
        sizePercentage: number
    ): `polygon(${string})` {
        let output = "";

        if (currentGradientValues.length !== amount) {
            currentGradientValues = [];

            for (let i = 0; i < amount; i++) {
                let [x, y] = [Math.round(Math.random() * 100), Math.round(Math.random() * 100)];
                currentGradientValues.push([x, y]);
            }
        } else {
            for (let i = 0; i < Math.floor(amount * (1 - reusePercentage)); i++) {
                const index = Math.floor(Math.random() * amount);
                let [x, y] = [Math.round(Math.random() * 100), Math.round(Math.random() * 100)];
                currentGradientValues[index] = [x, y];
            }
        }

        const xOffset = (1 - sizePercentage) * Math.random();
        const yOffset = (1 - sizePercentage) * Math.random();

        for (const [x, y] of currentGradientValues) {
            output += `${Math.round(x * sizePercentage) + Math.round(xOffset * 100)}% ${Math.round(y * sizePercentage) + Math.round(yOffset * 100)}%,`;
        }

        return `polygon(${output.slice(0, output.length - 1)})`;
    }

    const updateBlob = () => {
        currentClipPath = createBlobClip(amount, reusePercentage, sizePercentage);
    };
    let currentClipPath = $state(createBlobClip(amount, reusePercentage, sizePercentage));
    let interval = setInterval(() => updateBlob(), intervalSeconds * 1000);

    onMount(() => {
        updateBlob();
    });

    onDestroy(() => {
        clearInterval(interval);
    });
</script>

<div
    class={`${twMerge(`absolute h-full w-full transition-[clip-path] ease-linear`, rest.class?.toString() ?? "")}`}
    style={`clip-path: ${currentClipPath};${rest.style}`}
></div>
