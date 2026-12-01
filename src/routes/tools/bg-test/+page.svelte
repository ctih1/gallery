<script lang="ts">
    import Blobby from "$lib/components/Blobby.svelte";
    import Input from "$lib/components/Input.svelte";

    let currentGradientValues: [number, number][] = [];

    let bgBlobPercentage: number = $state(1.5);
    let bgBlobCurveAmount: number = $state(15);
    let fgBlobPercentage: number = $state(1.1);
    let fgBlobCurveAmount: number = $state(80);
    let fgBlobColor: string = $state("#9810fa");
    let bgBlobColor: string = $state("#2b7fff");
    let bgBlobOpacity: number = $state(0.3);
    let fgBlobOpacity: number = $state(0.6);

    function createBlobClip(amount: number, reusePercentage: number): `polygon(${string})` {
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

        for (const [x, y] of currentGradientValues) {
            output += `${x}% ${y}%,`;
        }

        return `polygon(${output.slice(0, output.length - 1)})`;
    }

    let currentClipPath = $state(createBlobClip(50, 0.0));
    setInterval(() => {
        currentClipPath = createBlobClip(50, 0.0);
    }, 2000);
</script>

<div>
    <h1>Background test</h1>

    <Input
        bind:value={bgBlobPercentage}
        type="range"
        label="BG Blob size%"
        min="0.0"
        max="2.0"
        step="0.01"
    />
    <Input
        bind:value={bgBlobCurveAmount}
        type="range"
        label="BG Blob curve amount"
        min="1.0"
        max="150"
        step="1.0"
    />
    <Input
        bind:value={bgBlobOpacity}
        type="range"
        label="BG Blob opacity"
        min="0.0"
        max="1.0"
        step="0.01"
    />

    <Input bind:value={bgBlobColor} type="color" label="BG blob color" />
    <Input
        bind:value={fgBlobPercentage}
        type="range"
        label="FG Blob size%"
        min="0.0"
        max="2.0"
        step="0.01"
    />
    <Input
        bind:value={fgBlobCurveAmount}
        type="range"
        label="FG Blob curve amount"
        min="1.0"
        max="150"
        step="1.0"
    />
    <Input
        bind:value={fgBlobOpacity}
        type="range"
        label="FG Blob opacity"
        min="0.0"
        max="1.0"
        step="0.01"
    />
    <Input bind:value={fgBlobColor} type="color" label="FG blob color" />

    <div id="gradient" class="relative h-96 w-full blur-[70px]">
        <Blobby
            amount={bgBlobCurveAmount}
            sizePercentage={bgBlobPercentage}
            style={`background-color: ${bgBlobColor}; opacity: ${bgBlobOpacity * 100}%`}
            class="bg-blue-500 opacity-30 duration-[8s]"
            intervalSeconds={4}
            reusePercentage={0.5}
        />
        <Blobby
            amount={fgBlobCurveAmount}
            sizePercentage={fgBlobPercentage}
            class="opacity-60 duration-[4s]"
            style={`background-color: ${fgBlobColor}; opacity: ${fgBlobOpacity * 100}%`}
            intervalSeconds={2}
            reusePercentage={0}
        />
    </div>
</div>
