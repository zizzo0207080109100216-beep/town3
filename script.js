// 343行目付近
function renderNPCList(npcsHere) {
    return `
        <div class="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-4">
            ${npcsHere.map(npc => {
                const friendshipLevel = gameState.friendship[npc.id] || 0;
                // 🚨 ここを修正: onclick属性の値をシングルクォートで囲み、IDを確実に出力します。
                return `
                    <button
                        onclick="window.talkToNPC(${npc.id})"
                        class="bg-yellow-100 p-2 rounded-xl border-2 border-yellow-300 hover:scale-105 transition"
                    >
                        <div class="text-3xl mb-1">${npc.emoji}</div>
                        <div class="font-bold text-xs">${npc.name}</div>
                        <div class="text-xs text-green-600">友好度: ${friendshipLevel}%</div>
                    </button>
                `;
            }).join('')}
        </div>
    `;
}