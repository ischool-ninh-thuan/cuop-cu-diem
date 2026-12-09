
// ==UserScript==
// @name         CuopCuDiem Tool
// @namespace    CuopCuDiem Tool
// @version      1.1.0
// @description  Load tool from GitHub
// @match        *://*/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(async () => {
    const url = "https://raw.githubusercontent.com/ischool-ninh-thuan/cuop-cu-diem/refs/heads/main/main.js";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const code = await response.text();

        // Kiểm tra nội dung tải về
        if (!code.trim()) {
            throw new Error("File JavaScript rỗng!");
        }

        // Thực thi code trong Console context
        (0, eval)(code);

        console.log("[iSchool Tool] Loaded successfully!");

    } catch (error) {
        console.error("[iSchool Tool] Error:", error);
    }
})();
