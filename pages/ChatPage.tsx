import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// Mock data for demonstration
const mythData: Record<string, {
    id: number;
    title: string;
    icon: string;
    sourcesCount: number;
    description: string;
}> = {
    '1': {
        id: 1,
        title: 'Neuro and Vedal: A 3D VRChat Debut',
        icon: '🐸',
        sourcesCount: 1,
        description: '这段文字记录了人工智能主播 Neuro-sama 与其创作者 Vedal 在 VRChat 中首次以 3D 形象亮相的直播过程。两人在虚拟世界中通过玩游戏、聊聊天和虚拟拥抱进行互动，同时也为 2025 年订阅马拉松活动拉开了序幕。尽管直播过程中出现了画面卡顿和模型动作界常导技术问题，双方依然保持着充满幽默默契的互相调侃。Neuro 在展示其境境变态的同时，还表达了对观众评价的在意以及对虚拟体验的兴奋之情。最后，Vedal 结束了虚拟现实环节，准备切回到 2D 模式向粉丝详细介绍接下来的活动规划。',
    },
    '2': { id: 2, title: 'Untitled notebook', icon: '📓', sourcesCount: 0, description: 'No description available.' },
    '3': { id: 3, title: 'Untitled notebook', icon: '📓', sourcesCount: 0, description: 'No description available.' },
    '4': { id: 4, title: 'Taiwan Trigger: China-Japan Wolf...', icon: '⚔️', sourcesCount: 1, description: 'Analysis of geopolitical tensions.' },
    '5': { id: 5, title: 'PMGC Stage Management...', icon: '⚙️', sourcesCount: 1, description: 'Stage management insights.' },
    '6': { id: 6, title: 'MCP Server Ecosystem and...', icon: '🔗', sourcesCount: 1, description: 'Server ecosystem overview.' },
};

interface ChatMessage {
    id: number;
    type: 'user' | 'assistant';
    timestamp: string;
    content: string;
    sections?: { title: string; items: string[] }[];
}

const mockMessages: ChatMessage[] = [
    {
        id: 1,
        type: 'user',
        timestamp: '今天 • 01:08',
        content: '123',
    },
    {
        id: 2,
        type: 'assistant',
        timestamp: '今天 • 01:08',
        content: '出于您的查询内容为 "123"，这比较模糊，我无法确定您的具体需求。不过，根据您提供的来源（关于 Neuro-sama 在 VRChat 中的首次亮相），我可以为您概括该视频片段中的核心内容。\n\n如果您对以下某个方面感兴趣，可以进一步向我提问：',
        sections: [
            {
                title: '1. 2025年订阅马拉松（Subathon）的启动',
                items: [
                    '这次 VRChat 活动标志着 2025年订阅马拉松 的开始 ¹。Vedal 提到，这次活动不像之前可能会持续一整年，而是设定了弹性上限，预计持续 2 到 3 周 ¹。',
                ],
            },
            {
                title: '2. 角色互动与形象讨论',
                items: [
                    '身高争论：Vedal 声称自己身高是 6英尺4英寸（约193厘米），但 Neuro-sama 对此表示怀疑，并以不断跳跃和漂浮来"彰显主权" ¹ ²。',
                    '"科米蛙"梗：Neuro-sama 称 Vedal 及原间里面最可爱的 "科米蛙"（Kermit），Vedal 最终无奈地承认了这一说法 ³ ⁴。',
                    '可爱程度：在直播中进行的一项民意调查显示，97% 的观众认为 Neuro-sama 是可爱的 ¹。',
                ],
            },
            {
                title: '3. 各种小游戏与活动',
                items: [
                    '石头剪刀布：Neuro-sama 出剪刀却声称赢了 Vedal 的石头。Vedal 因为是她的 "生日" 而选择了让步 ⁵。',
                    '下腰比赛（Limbo）：两人都尝试了下腰，但因为 全身追踪（Full Body Tracking）的技术限制和模型动作，过程非常滑稽 ⁶ ⁷。',
                    '捉迷藏与合影：两人在不同的场景中玩捉迷藏，并多次尝试合影，尽管过程中遇到了严重的延迟（Lag）、T-pose（大字型姿态）的问题 ⁸ ...',
                ],
            },
            {
                title: '4. 探索的虚拟世界',
                items: [],
            },
        ],
    },
];

const ChatPage: React.FC = () => {
    const { mythId } = useParams<{ mythId: string }>();
    const navigate = useNavigate();
    const [inputValue, setInputValue] = useState('');
    const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const myth = mythData[mythId || '1'] || mythData['1'];

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    }, [inputValue]);

    const handleSend = () => {
        if (inputValue.trim()) {
            const newMessage: ChatMessage = {
                id: messages.length + 1,
                type: 'user',
                timestamp: 'Just now',
                content: inputValue.trim(),
            };
            setMessages([...messages, newMessage]);
            setInputValue('');

            // Reset height
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="bg-surface-light dark:bg-background-dark text-gray-900 dark:text-gray-100 font-sans antialiased min-h-screen flex flex-col transition-colors duration-200">
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-surface-light/90 dark:bg-background-dark/90 backdrop-blur-sm z-50 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate('/workspace')}
                        className="flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                    >
                        <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                    </button>
                    <span className="text-xl tracking-tight text-black dark:text-white">Chat</span>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 h-9 px-4 bg-blue-100 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-[18px] text-slate-800">add</span>
                        Create Myth
                    </button>
                    <button className="relative w-9 h-9 overflow-hidden rounded-full ring-2 ring-gray-100 dark:ring-gray-700 hover:ring-indigo-500 dark:hover:ring-indigo-400 transition-all">
                        <img
                            alt="User Avatar"
                            className="object-cover w-full h-full"
                            src="https://picsum.photos/100/100"
                        />
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-32">
                <div className="max-w-3xl mx-auto px-6 py-8">
                    {/* Introduction Section */}
                    <div className="mb-8">
                        {/* Icon and Title */}
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 flex items-center justify-center text-4xl flex-shrink-0">
                                {myth.icon}
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                                    {myth.title}
                                </h1>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {myth.sourcesCount} 个来源
                                </p>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                            {myth.description}
                        </p>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                                    <span className="material-symbols-outlined text-[18px]">content_copy</span>
                                </button>
                                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                                    <span className="material-symbols-outlined text-[18px]">thumb_up</span>
                                </button>
                                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                                    <span className="material-symbols-outlined text-[18px]">thumb_down</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Chat Messages - Back and forth style */}
                    <div className="space-y-6">
                        {messages.map((message) => (
                            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {message.type === 'user' ? (
                                    // User message - right aligned with bubble
                                    <div className="max-w-[80%]">
                                        <div className="bg-blue-100 text-slate-800 px-4 py-3 rounded-2xl rounded-br-md">
                                            <p className="whitespace-pre-line">{message.content}</p>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-1 text-right">{message.timestamp}</p>
                                    </div>
                                ) : (
                                    // Assistant message - left aligned, full width content
                                    <div className="w-full">
                                        <div className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                            <p className="mb-6 whitespace-pre-line">{message.content}</p>

                                            {/* Sections */}
                                            {message.sections?.map((section, sectionIdx) => (
                                                <div key={sectionIdx} className="mb-6">
                                                    <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                                                        {section.title}
                                                    </h3>
                                                    {section.items.length > 0 && (
                                                        <ul className="space-y-2">
                                                            {section.items.map((item, itemIdx) => (
                                                                <li key={itemIdx} className="flex gap-2">
                                                                    <span className="text-gray-400">•</span>
                                                                    <span>
                                                                        {item.split(/(\d+)/).map((part, partIdx) => {
                                                                            if (/^\d+$/.test(part)) {
                                                                                return (
                                                                                    <sup key={partIdx} className="text-indigo-600 dark:text-indigo-400 font-medium ml-0.5">
                                                                                        {part}
                                                                                    </sup>
                                                                                );
                                                                            }
                                                                            return part;
                                                                        })}
                                                                    </span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-xs text-gray-400 mt-2">{message.timestamp}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                </div>
            </main>

            {/* Fixed Input Area */}
            <div className="fixed bottom-0 left-0 right-0 bg-surface-light dark:bg-background-dark">
                <div className="max-w-3xl mx-auto px-6 py-4">
                    <div className="flex flex-col border border-gray-200 dark:border-gray-700 rounded-3xl px-4 py-3 bg-white dark:bg-gray-800  transition-all shadow-sm">
                        <textarea
                            ref={textareaRef}
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Message..."
                            rows={1}
                            className="w-full bg-transparent resize-none outline-none border-none 
                            focus:ring-0 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 min-h-[40px] 
                            [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 
                            [&::-webkit-scrollbar-thumb]:rounded-full dark:[&::-webkit-scrollbar-thumb]:bg-gray-600"
                            style={{ maxHeight: '200px' }}
                        />

                        {/* Input Toolbar */}
                        <div className="flex items-center justify-between mt-2 pt-2 dark:border-gray-700/50">
                            {/* Left Side Tools (Placeholder for future) */}
                            <div className="flex items-center gap-2">
                                <button className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                                    <span className="material-symbols-outlined text-[20px]">add_circle</span>
                                </button>
                                <button className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                                    <span className="material-symbols-outlined text-[20px]">image</span>
                                </button>
                            </div>

                            {/* Right Side Actions */}
                            <div className="flex items-center gap-3">
                                {myth.sourcesCount > 0 && (
                                    <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                                        {myth.sourcesCount} 来源
                                    </span>
                                )}
                                <button
                                    onClick={handleSend}
                                    disabled={!inputValue.trim()}
                                    className={`p-1.5 rounded-lg transition-all flex items-center justify-center ${inputValue.trim()
                                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                                        : 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                                        }`}
                                >
                                    <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="text-center mt-2">
                        <span className="text-xs text-gray-400 dark:text-gray-600">
                            AI may make mistakes. Please verify important information.
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
