import {
    collection,
    getDocs,
    onSnapshot,
    query,
    orderBy
} from "firebase/firestore";

import { db } from "./firebase";

function getPostsQuery() {
    return query(
        collection(db, "posts"),
        orderBy("createdAt", "desc")
    );
}

function mapPosts(snapshot) {
    return snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id
    }));
}

export async function getPosts() {
    const snapshot = await getDocs(getPostsQuery());

    return mapPosts(snapshot);
}

export function subscribeToPosts(onUpdate, onError) {
    return onSnapshot(
        getPostsQuery(),
        (snapshot) => {
            onUpdate(mapPosts(snapshot));
        },
        onError
    );
}