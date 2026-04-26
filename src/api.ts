const BASE_URL = import.meta.env.VITE_API_URL || "/api";

export async function register(username: string, email: string, password: string) {
    const res = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
    });
    return res.json();
}

export async function login(username: string, password: string) {
    const form = new FormData();
    form.append("username", username);
    form.append("password", password);

    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        body: form
    });
    return res.json();
}

export async function getMe() {
    const token = localStorage.getItem('token');
    const res = await fetch(`${BASE_URL}/auth/me`, {
        headers: { "Authorization": `Bearer ${token}` }
    });
    return res.json();
}

export async function getForumPosts(category?: string) {
    const token = localStorage.getItem('token');
    const url = category ? `${BASE_URL}/forum/posts?category=${category}` : `${BASE_URL}/forum/posts`;
    const res = await fetch(url, { headers: { "Authorization": `Bearer ${token}` } });
    return res.json();
}

export async function createForumPost(title: string, content: string, category: string) {
    const token = localStorage.getItem('token');
    const res = await fetch(`${BASE_URL}/forum/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ title, content, category })
    });
    return res.json();
}

export async function getForumThread(id: number) {
    const token = localStorage.getItem('token');
    const res = await fetch(`${BASE_URL}/forum/posts/${id}`, {
        headers: { "Authorization": `Bearer ${token}` }
    });
    return res.json();
}

export async function createReply(postId: number, content: string) {
    const token = localStorage.getItem('token');
    const res = await fetch(`${BASE_URL}/forum/posts/${postId}/replies`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ content })
    });
    return res.json();
}

export async function communityChat(
    question: string,
    game_name: string,
    category?: string,
    messages: { role: string; content: string }[] = []
) {
    const token = localStorage.getItem('token');
    const res = await fetch(`${BASE_URL}/community/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ question, game_name, category: category || null, messages })
    });
    return res.json();
}

export async function explainPost(title: string, selftext: string, url: string, category: string, game_name: string) {
    const token = localStorage.getItem('token');
    const res = await fetch(`${BASE_URL}/community/post-answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ title, selftext, url, category, game_name })
    });
    return res.json();
}

export async function getTrending(game: string, category: string, viewAll: boolean = false, raw: boolean = false) {
    const token = localStorage.getItem('token');
    const res = await fetch(
        `${BASE_URL}/community/trending?game=${encodeURIComponent(game)}&category=${encodeURIComponent(category)}&view_all=${viewAll}&raw=${raw}`,
        { headers: { "Authorization": `Bearer ${token}` } }
    );
    return res.json();
}

export async function chat(
    question: string,
    category?: string,
    messages: { role: string; content: string }[] = []
) {
    const token = localStorage.getItem('token');
    const res = await fetch(`${BASE_URL}/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ question, top_k: 5, category: category || null, messages })
    });
    return res.json();
}
