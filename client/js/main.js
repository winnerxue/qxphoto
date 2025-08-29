/* client/js/main.js */
// 处理表单提交、图片上传和 API 请求的逻辑

// DOM 加载完成后执行
document.addEventListener('DOMContentLoaded', function () {
    // 获取表单和相关元素
    const form = document.getElementById('submissionForm');
    const generateBtn = document.getElementById('generatePhraseBtn');
    const messageTextarea = document.getElementById('message');
    const imageUploadArea = document.getElementById('imageUploadArea');
    const fileInput = document.getElementById('image');
    const imagePreview = document.getElementById('imagePreview');
    const resultDiv = document.getElementById('result');

    // 点击图片上传区域时触发文件选择
    imageUploadArea.addEventListener('click', (e) => {
        // 防止事件冒泡，避免触发按钮点击等
        if (e.target === imageUploadArea || e.target.tagName !== 'INPUT') {
            fileInput.click();
        }
    });

    // 文件选择后进行预览
    fileInput.addEventListener('change', function () {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                imagePreview.src = e.target.result;
                imagePreview.style.display = 'block';
                imageUploadArea.querySelector('p').style.display = 'none'; // 隐藏提示文字
                imageUploadArea.querySelector('.material-icons').style.display = 'none'; // 隐藏图标
            }
            reader.readAsDataURL(file);
        }
    });

    // 点击“生成表白语”按钮
    generateBtn.addEventListener('click', async function (e) {
        e.preventDefault(); // 阻止表单默认提交行为
        try {
            // 添加加载指示器
            const originalText = generateBtn.innerHTML;
            generateBtn.innerHTML = '<span class="material-icons">hourglass_empty</span> 生成中...';
            generateBtn.disabled = true;

            // 向后端 API 发起 GET 请求获取随机表白语
            const response = await fetch('/api/phrases');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            // 将获取到的表白语填充到文本域中
            messageTextarea.value = data.phrase;
            
            // 恢复按钮状态
            generateBtn.innerHTML = originalText;
            generateBtn.disabled = false;
            
        } catch (error) {
            console.error('获取表白语失败:', error);
            alert('获取表白语失败，请稍后再试。');
            // 恢复按钮状态
            generateBtn.innerHTML = '<span class="material-icons">auto_fix_high</span> 随机生成一句浪漫表白语';
            generateBtn.disabled = false;
        }
    });

    // 表单提交事件
    form.addEventListener('submit', async function (e) {
        e.preventDefault(); // 阻止表单默认提交

        // 简单的前端验证
        const toName = document.getElementById('toName').value.trim();
        const fromName = document.getElementById('fromName').value.trim();
        const message = messageTextarea.value.trim();
        const imageFile = fileInput.files[0];

        if (!toName || !fromName || !message) {
            alert('请填写所有必填字段。');
            return;
        }

        if (!imageFile) {
            alert('请上传一张图片。');
            return;
        }

        // 创建 FormData 对象，用于包含文件和文本数据
        const formData = new FormData(form);

        // 更改提交按钮状态
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="material-icons">hourglass_top</span> 提交中...';
        submitBtn.disabled = true;

        try {
            // 向后端 API 发起 POST 请求提交表单数据
            // 注意：这里使用 `/api/submissions` 路径，与后端路由对应
            const response = await fetch('/api/submissions', {
                method: 'POST',
                body: formData // 直接发送 FormData，fetch 会自动设置正确的 Content-Type
            });

            const data = await response.json();

            if (response.ok) {
                // 提交成功
                // 显示生成的链接
                resultDiv.innerHTML = `
                    <h2>表白提交成功！</h2>
                    <p>你的专属表白页面已生成：</p>
                    <a href="${data.displayUrl}" target="_blank" id="shareLink">${data.displayUrl}</a>
                    <p>点击链接即可查看，也可以复制分享给 TA。</p>
                `;
                // 可选：清空表单
                form.reset();
                imagePreview.style.display = 'none';
                imageUploadArea.querySelector('p').style.display = 'block'; // 显示提示文字
                imageUploadArea.querySelector('.material-icons').style.display = 'inline-block'; // 显示图标
            } else {
                // 提交失败，显示错误信息
                alert('提交失败: ' + (data.error || '未知错误'));
            }
        } catch (error) {
            console.error('提交表白时出错:', error);
            alert('提交表白时发生网络错误。');
        } finally {
            // 恢复提交按钮状态
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });

});