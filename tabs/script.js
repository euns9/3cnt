import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Firebase 설정
const firebaseConfig = {
  apiKey: "AIzaSyDLDuPae2t65gYSi7vtrlRyHhNgov22K78",
  authDomain: "venus13110.firebaseapp.com",
  projectId: "venus13110",
  storageBucket: "venus13110.appspot.com",
  messagingSenderId: "455743984082",
  appId: "1:455743984082:web:5ec87e04c95a1b6adaf80b",
  measurementId: "G-E33JCLTJJ8"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 문서 로드 시 실행
document.addEventListener("DOMContentLoaded", async () => {
  // 전체 글 목록
  async function loadAllPosts() {
    const postList = document.getElementById("postList");
    if (!postList) return;

    try {
      const q = query(collection(db, "posts"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      postList.innerHTML = "";

      if (snapshot.empty) {
        postList.innerHTML = "<li>글이 없습니다.</li>";
        return;
      }

      snapshot.forEach((doc) => {
        const data = doc.data();
        if (data.isNotice) return;

        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `post.html?id=${doc.id}`;
        a.textContent = data.category ? `[${data.category}] ${data.title || "제목 없음"}` : data.title || "제목 없음";
        li.appendChild(a);
        postList.appendChild(li);
      });
    } catch (error) {
      console.error("글 로드 실패:", error);
      postList.innerHTML = "<li>글을 불러오는 중 오류가 발생했습니다.</li>";
    }
  }

  // 메인 페이지 - 최신글 미리보기
  async function loadRecentPosts() {
    const recentList = document.getElementById("recentPostList");
    if (!recentList) return;

    try {
      const q = query(collection(db, "posts"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      recentList.innerHTML = "";

      if (snapshot.empty) {
        recentList.innerHTML = "<li>글이 없습니다.</li>";
        return;
      }

      let count = 0;
      snapshot.forEach((doc) => {
        const data = doc.data();
        if (data.isNotice) return;

        if (count < 5) {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = `pages/post.html?id=${doc.id}`; // index.html에서 상대 경로 맞춤
          a.textContent = data.category ? `[${data.category}] ${data.title || "제목 없음"}` : data.title || "제목 없음";
          li.appendChild(a);
          recentList.appendChild(li);
          count++;
        }
      });
    } catch (error) {
      console.error("최신글 로드 실패:", error);
      recentList.innerHTML = "<li>글을 불러오는 중 오류가 발생했습니다.</li>";
    }
  }

  // 현재 페이지에 따라 실행
  if (window.location.pathname.includes("all.html")) {
    loadAllPosts();
  } else if (
    window.location.pathname === "/" ||
    window.location.pathname.includes("index.html")
  ) {
    loadRecentPosts();
  }
});
