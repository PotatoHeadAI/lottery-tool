// 抽奖小工具 - 主逻辑
class LotteryTool {
    constructor() {
        this.participants = [];
        this.winners = [];
        this.history = [];
        this.isSpinning = false;
        
        this.initElements();
        this.initEventListeners();
        this.updateCounter();
    }
    
    initElements() {
        // 获取DOM元素
        this.participantsTextarea = document.getElementById('participants');
        this.countElement = document.getElementById('count');
        this.prizeCountSlider = document.getElementById('prize-count');
        this.prizeValueElement = document.getElementById('prize-value');
        this.startButton = document.getElementById('start-lottery');
        this.wheelElement = document.getElementById('wheel');
        this.wheelTextElement = this.wheelElement.querySelector('.wheel-text');
        this.winnersListElement = document.getElementById('winners-list');
        this.resetButton = document.getElementById('reset-btn');
        this.exportButton = document.getElementById('export-btn');
        this.historyButton = document.getElementById('history-btn');
        this.historyModal = document.getElementById('history-modal');
        this.historyListElement = document.getElementById('history-list');
        this.closeModalButton = this.historyModal.querySelector('.close-modal');
        
        // 音效
        this.spinSound = document.getElementById('spin-sound');
        this.winSound = document.getElementById('win-sound');
    }
    
    initEventListeners() {
        // 参与者输入监听
        this.participantsTextarea.addEventListener('input', () => {
            this.updateParticipants();
            this.updateCounter();
        });
        
        // 抽奖数量滑块监听
        this.prizeCountSlider.addEventListener('input', () => {
            this.prizeValueElement.textContent = this.prizeCountSlider.value;
        });
        
        // 开始抽奖按钮
        this.startButton.addEventListener('click', () => this.startLottery());
        
        // 重置按钮
        this.resetButton.addEventListener('click', () => this.resetLottery());
        
        // 导出按钮
        this.exportButton.addEventListener('click', () => this.exportResults());
        
        // 历史记录按钮
        this.historyButton.addEventListener('click', () => this.showHistory());
        
        // 关闭模态框
        this.closeModalButton.addEventListener('click', () => this.hideHistory());
        this.historyModal.addEventListener('click', (e) => {
            if (e.target === this.historyModal) this.hideHistory();
        });
        
        // 初始化参与者
        this.updateParticipants();
    }
    
    updateParticipants() {
        const text = this.participantsTextarea.value.trim();
        this.participants = text.split('\n')
            .map(name => name.trim())
            .filter(name => name.length > 0);
    }
    
    updateCounter() {
        this.countElement.textContent = this.participants.length;
        
        // 更新滑块最大值
        const maxPrizes = Math.min(this.participants.length, 10);
        this.prizeCountSlider.max = maxPrizes;
        if (parseInt(this.prizeCountSlider.value) > maxPrizes) {
            this.prizeCountSlider.value = maxPrizes;
            this.prizeValueElement.textContent = maxPrizes;
        }
    }
    
    startLottery() {
        if (this.isSpinning) return;
        
        // 检查参与者数量
        if (this.participants.length === 0) {
            alert('请先输入参与者名单！');
            return;
        }
        
        const prizeCount = parseInt(this.prizeCountSlider.value);
        if (prizeCount > this.participants.length) {
            alert('抽奖数量不能超过参与者数量！');
            return;
        }
        
        // 获取抽奖模式
        const mode = document.querySelector('input[name="mode"]:checked').value;
        
        // 开始抽奖动画
        this.isSpinning = true;
        this.startButton.disabled = true;
        this.startButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 抽奖中...';
        
        // 播放音效
        this.playSpinSound();
        
        // 转盘动画
        this.animateWheel(() => {
            // 执行抽奖逻辑
            this.drawWinners(prizeCount, mode);
            
            // 显示结果
            this.displayWinners();
            
            // 保存到历史记录
            this.saveToHistory();
            
            // 重置按钮状态
            this.isSpinning = false;
            this.startButton.disabled = false;
            this.startButton.innerHTML = '<i class="fas fa-play"></i> 开始抽奖！';
            
            // 播放中奖音效
            this.playWinSound();
        });
    }
    
    animateWheel(callback) {
        let rotations = 0;
        const totalRotations = 5; // 旋转5圈
        const duration = 2000; // 2秒
        
        this.wheelTextElement.textContent = '抽奖中...';
        this.wheelElement.style.transition = 'transform 2s cubic-bezier(0.2, 0.8, 0.3, 1)';
        
        // 开始旋转
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // 缓动函数
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentRotation = 360 * totalRotations * easeOut;
            
            this.wheelElement.style.transform = `rotate(${currentRotation}deg)`;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // 动画完成
                setTimeout(() => {
                    this.wheelElement.style.transition = 'none';
                    this.wheelElement.style.transform = 'rotate(0deg)';
                    setTimeout(() => {
                        this.wheelElement.style.transition = 'transform 2s cubic-bezier(0.2, 0.8, 0.3, 1)';
                        callback();
                    }, 50);
                }, 500);
            }
        };
        
        animate();
    }
    
    drawWinners(count, mode) {
        this.winners = [];
        let availableParticipants = [...this.participants];
        
        // 根据模式调整抽奖逻辑
        switch(mode) {
            case 'exclude':
                // 排除已中奖者（从剩余参与者中抽取）
                const previousWinners = this.history.flatMap(h => h.winners);
                availableParticipants = availableParticipants.filter(
                    p => !previousWinners.includes(p)
                );
                
                if (availableParticipants.length < count) {
                    alert('排除已中奖者后，剩余参与者不足！将使用所有参与者进行抽奖。');
                    availableParticipants = [...this.participants];
                }
                break;
                
            case 'weighted':
                // 简单的概率加权（名字越短，中奖概率越高）
                const weightedPool = [];
                availableParticipants.forEach(participant => {
                    const weight = Math.max(1, 10 - participant.length); // 名字越短，权重越高
                    for (let i = 0; i < weight; i++) {
                        weightedPool.push(participant);
                    }
                });
                availableParticipants = weightedPool;
                break;
        }
        
        // 随机抽取
        for (let i = 0; i < count; i++) {
            if (availableParticipants.length === 0) break;
            
            const randomIndex = Math.floor(Math.random() * availableParticipants.length);
            const winner = availableParticipants[randomIndex];
            
            this.winners.push(winner);
            
            // 如果模式不是weighted，移除已中奖者（避免重复中奖）
            if (mode !== 'weighted') {
                availableParticipants = availableParticipants.filter(p => p !== winner);
            }
        }
    }
    
    displayWinners() {
        // 清空现有列表
        this.winnersListElement.innerHTML = '';
        
        if (this.winners.length === 0) {
            this.winnersListElement.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>没有抽中任何参与者</p>
                </div>
            `;
            this.wheelTextElement.textContent = '抽奖完成';
            return;
        }
        
        // 显示中奖者
        this.winners.forEach((winner, index) => {
            const winnerElement = document.createElement('div');
            winnerElement.className = 'winner-item';
            winnerElement.innerHTML = `
                <span class="winner-name">${winner}</span>
                <span class="winner-number">${index + 1}</span>
            `;
            
            // 添加动画延迟
            winnerElement.style.animationDelay = `${index * 0.2}s`;
            this.winnersListElement.appendChild(winnerElement);
        });
        
        // 更新转盘文本
        if (this.winners.length === 1) {
            this.wheelTextElement.textContent = `恭喜 ${this.winners[0]}！`;
        } else {
            this.wheelTextElement.textContent = `恭喜 ${this.winners.length} 位中奖者！`;
        }
    }
    
    saveToHistory() {
        if (this.winners.length === 0) return;
        
        const historyEntry = {
            date: new Date().toLocaleString('zh-CN'),
            participants: this.participants.length,
            winners: [...this.winners]
        };
        
        this.history.unshift(historyEntry); // 添加到开头
        
        // 只保留最近10条记录
        if (this.history.length > 10) {
            this.history = this.history.slice(0, 10);
        }
    }
    
    showHistory() {
        this.updateHistoryDisplay();
        this.historyModal.classList.add('active');
    }
    
    hideHistory() {
        this.historyModal.classList.remove('active');
    }
    
    updateHistoryDisplay() {
        if (this.history.length === 0) {
            this.historyListElement.innerHTML = `
                <div class="empty-history">
                    <i class="fas fa-scroll"></i>
                    <p>暂无抽奖历史记录</p>
                </div>
            `;
            return;
        }
        
        this.historyListElement.innerHTML = this.history.map((entry, index) => `
            <div class="history-item">
                <div class="history-date">${entry.date} (${entry.participants}人参与)</div>
                <div class="history-winners">中奖者：${entry.winners.join('、')}</div>
            </div>
        `).join('');
    }
    
    resetLottery() {
        if (this.isSpinning) return;
        
        if (confirm('确定要重置抽奖吗？当前结果将会丢失。')) {
            this.winners = [];
            this.displayWinners();
            this.wheelTextElement.textContent = '等待抽奖...';
            this.wheelElement.style.transform = 'rotate(0deg)';
        }
    }
    
    exportResults() {
        if (this.winners.length === 0) {
            alert('暂无抽奖结果可导出！');
            return;
        }
        
        const exportData = {
            timestamp: new Date().toISOString(),
            participants: this.participants,
            winners: this.winners,
            settings: {
                prizeCount: parseInt(this.prizeCountSlider.value),
                mode: document.querySelector('input[name="mode"]:checked').value
            }
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        // 创建下载链接
        const downloadLink = document.createElement('a');
        downloadLink.href = URL.createObjectURL(dataBlob);
        downloadLink.download = `lottery-results-${new Date().getTime()}.json`;
        downloadLink.click();
        
        alert('抽奖结果已导出为JSON文件！');
    }
    
    playSpinSound() {
        if (this.spinSound) {
            this.spinSound.currentTime = 0;
            this.spinSound.play().catch(e => console.log('音效播放失败:', e));
        }
    }
    
    playWinSound() {
        if (this.winSound) {
            this.winSound.currentTime = 0;
            this.winSound.play().catch(e => console.log('音效播放失败:', e));
        }
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    const lottery = new LotteryTool();
    
    // 添加键盘快捷键
    document.addEventListener('keydown', (e) => {
        // Ctrl + Enter 开始抽奖
        if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault();
            lottery.startLottery();
        }
        
        // Escape 关闭模态框
        if (e.key === 'Escape' && lottery.historyModal.classList.contains('active')) {
            lottery.hideHistory();
        }
    });
    
    console.log('🎰 马铃薯头抽奖小工具已加载完成！');
});