import { TG_CHAT_ID, TG_TOKEN } from "$env/static/private";

export async function POST({ request, url }) {
    let {
        latexText,
        outputText,
        latexicusVersion
    }: {
        latexText: string;
        outputText: string;
        latexicusVersion: string;
    } = await request.json();

    const res = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
        method: "POST",
        body: new URLSearchParams({
            chat_id: TG_CHAT_ID,
            text: `${latexText}->${outputText}:${latexicusVersion}`
        }).toString(),
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        }
    });

    console.log(await res.text());
    console.log(
        new URLSearchParams({
            chat_id: TG_CHAT_ID,
            text: `${latexText}->${outputText}:${latexicusVersion}`
        }).toString()
    );

    return new Response(JSON.stringify({ ok: res.ok }), {
        headers: {
            "Content-Type": "application/json"
        }
    });
}
