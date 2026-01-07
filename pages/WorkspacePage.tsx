import React, { useState, useEffect, useRef } from 'react';
import { NotebookItem } from '../types';
import { useNavigate } from 'react-router-dom';

const initialNotebooks: NotebookItem[] = [
    { id: 'new', type: 'new' },
    { id: 1, type: 'notebook', title: 'Neuro and Vedal: A 3D VRChat Debut', date: 'Jan 6, 2026', sourcesCount: 1, icon: '🐸', colorTheme: 'cyan', favorite: false },
    { id: 2, type: 'notebook', title: 'Untitled notebook', date: 'Jan 6, 2026', sourcesCount: 0, icon: '📓', colorTheme: 'indigo', favorite: false },
    { id: 3, type: 'notebook', title: 'Untitled notebook', date: 'Jan 6, 2026', sourcesCount: 0, icon: '📓', colorTheme: 'purple', favorite: true },
    { id: 4, type: 'notebook', title: 'Taiwan Trigger: China-Japan Wolf...', date: 'Nov 29, 2025', sourcesCount: 1, icon: '⚔️', colorTheme: 'amber', favorite: false },
    { id: 5, type: 'notebook', title: 'PMGC Stage Management...', date: 'Dec 8, 2025', sourcesCount: 1, icon: '⚙️', colorTheme: 'orange', favorite: false },
    { id: 6, type: 'notebook', title: 'MCP Server Ecosystem and...', date: 'Dec 2, 2025', sourcesCount: 1, icon: '🔗', colorTheme: 'blue', favorite: true },
    { id: 7, type: 'notebook', title: 'Dependency Injection: Manual,...', date: 'Dec 2, 2025', sourcesCount: 1, icon: '🔌', colorTheme: 'emerald', favorite: false },
    { id: 8, type: 'notebook', title: 'Ray Dalio: Principles of Life and Work', date: 'Dec 2, 2025', sourcesCount: 1, icon: '⚙️', colorTheme: 'stone', favorite: false },
    { id: 9, type: 'notebook', title: 'LangChain: The LLM Agent Orchestration...', date: 'Dec 1, 2025', sourcesCount: 2, icon: '🚀', colorTheme: 'sky', favorite: true },
];

const getColorClasses = (theme?: string) => {
    switch (theme) {
        case 'cyan': return 'bg-cyan-50 dark:bg-cyan-900/20';
        case 'indigo': return 'bg-indigo-50 dark:bg-indigo-900/20';
        case 'purple': return 'bg-purple-50 dark:bg-purple-900/20';
        case 'amber': return 'bg-amber-50 dark:bg-amber-900/20';
        case 'orange': return 'bg-orange-50 dark:bg-orange-900/20';
        case 'blue': return 'bg-blue-50 dark:bg-blue-900/20';
        case 'emerald': return 'bg-emerald-50 dark:bg-emerald-900/20';
        case 'stone': return 'bg-stone-50 dark:bg-stone-800';
        case 'sky': return 'bg-sky-50 dark:bg-sky-900/20';
        default: return 'bg-gray-50 dark:bg-gray-800';
    }
}

const WorkspacePage: React.FC = () => {
    const navigate = useNavigate();

    // State
    const [notebooks, setNotebooks] = useState<NotebookItem[]>(initialNotebooks);
    const [activeFilter, setActiveFilter] = useState<'all' | 'myths' | 'favorites'>('all');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const [sortOrder, setSortOrder] = useState<'recent' | 'name'>('recent');
    const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
    const sortDropdownRef = useRef<HTMLDivElement>(null);

    // Context Menu & Delete State
    const [activeMenuId, setActiveMenuId] = useState<string | number | null>(null);
    const [itemToDelete, setItemToDelete] = useState<string | number | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    // Handle clicks outside dropdowns
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            // Sort Dropdown
            if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
                setIsSortDropdownOpen(false);
            }
            // Context Menu
            if (activeMenuId !== null && menuRef.current && !menuRef.current.contains(event.target as Node)) {
                // Also check if the click target is one of the toggle buttons to avoid immediate reopen loop if handled in click handler
                // But simplest way is just: if click is outside menu, close it.
                // We rely on stopPropagation on the button to prevent this from firing when opening.
                setActiveMenuId(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [activeMenuId]);

    // Actions
    const handleMenuToggle = (e: React.MouseEvent, id: string | number) => {
        e.stopPropagation();
        setActiveMenuId(activeMenuId === id ? null : id);
    };

    const handleDeleteClick = (id: string | number) => {
        setItemToDelete(id);
        setActiveMenuId(null);
    };

    const handleRenameClick = (id: string | number) => {
        console.log('Rename clicked for', id);
        // Placeholder for rename logic
        setActiveMenuId(null);
    };

    const confirmDelete = () => {
        if (itemToDelete) {
            setNotebooks(prev => prev.filter(n => n.id !== itemToDelete));
            setItemToDelete(null);
        }
    };

    // Filter Logic
    const filteredNotebooks = notebooks.filter(item => {
        if (item.type === 'new') {
            return activeFilter !== 'favorites';
        }
        if (activeFilter === 'favorites') return item.favorite;
        if (activeFilter === 'myths') return !item.favorite;

        return true;
    });

    // Sort Logic
    const sortedNotebooks = [...filteredNotebooks].sort((a, b) => {
        if (a.type === 'new') return -1;
        if (b.type === 'new') return 1;

        if (sortOrder === 'name') {
            return (a.title || '').localeCompare(b.title || '');
        }
        return 0;
    });

    return (
        <div className="bg-surface-light dark:bg-background-dark text-gray-900 dark:text-gray-100 font-sans antialiased min-h-screen transition-colors duration-200">
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-surface-light/90 dark:bg-background-dark/90 backdrop-blur-sm z-50 border-b border-transparent dark:border-gray-800">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                    <span className="text-xl font-bold tracking-tight text-black dark:text-white">Myth</span>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300 hidden sm:block">Alexander</span>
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
            <main className="max-w-[1600px] mx-auto px-6 py-8">
                {/* Toolbar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => setActiveFilter('all')}
                            className={`px-4 py-1.5 text-sm font-medium transition-colors rounded-full ${activeFilter === 'all' ? 'text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white bg-transparent'}`}
                        >
                            All Myths
                        </button>
                        <button
                            onClick={() => setActiveFilter('myths')}
                            className={`px-4 py-1.5 text-sm font-medium transition-colors rounded-full ${activeFilter === 'myths' ? 'text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white bg-transparent'}`}
                        >
                            My Myths
                        </button>
                        <button
                            onClick={() => setActiveFilter('favorites')}
                            className={`px-4 py-1.5 text-sm font-medium transition-colors rounded-full ${activeFilter === 'favorites' ? 'text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white bg-transparent'}`}
                        >
                            My Favorites
                        </button>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center h-10 bg-gray-100 dark:bg-gray-800 rounded-lg p-1 box-border">
                            {/* Grid View Toggle */}
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-1.5 rounded-md transition-colors flex items-center justify-center h-full ${viewMode === 'grid' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                                title="Grid View"
                            >
                                <span className="material-symbols-outlined text-[20px]">grid_view</span>
                            </button>

                            {/* List View Toggle */}
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-1.5 rounded-md transition-colors flex items-center justify-center h-full ${viewMode === 'list' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                                title="List View"
                            >
                                <span className="material-symbols-outlined text-[20px]">list</span>
                            </button>
                        </div>

                        {/* Sort Dropdown */}
                        <div className="relative" ref={sortDropdownRef}>
                            <button
                                onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                                className="flex items-center h-10 gap-1 px-4 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                {sortOrder === 'recent' ? 'Recent' : 'Name'}
                                <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
                            </button>

                            {isSortDropdownOpen && (
                                <div className="absolute top-full right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 py-1 z-20 overflow-hidden">
                                    <button
                                        onClick={() => { setSortOrder('recent'); setIsSortDropdownOpen(false); }}
                                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${sortOrder === 'recent' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : 'text-gray-700 dark:text-gray-200'}`}
                                    >
                                        Recent
                                    </button>
                                    <button
                                        onClick={() => { setSortOrder('name'); setIsSortDropdownOpen(false); }}
                                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${sortOrder === 'name' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : 'text-gray-700 dark:text-gray-200'}`}
                                    >
                                        Name
                                    </button>
                                </div>
                            )}
                        </div>

                        <button className="flex items-center h-10 gap-2 px-5 bg-primary-dark dark:bg-white text-white dark:text-black rounded-lg text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-gray-200 dark:shadow-none">
                            <span className="material-symbols-outlined text-[18px]">add</span>
                            New
                        </button>
                    </div>
                </div>

                <h1 className="text-xl font-medium text-gray-800 dark:text-gray-100 mb-6">
                    {activeFilter === 'all' ? 'All Myths' : activeFilter === 'myths' ? 'My Myths' : 'My Favorites'}
                </h1>

                {/* Content Display */}
                {viewMode === 'grid' ? (
                    // Grid View
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                        {sortedNotebooks.map((item, index) => {
                            if (item.type === 'new') {
                                return (
                                    <div key={`new-${index}`} className="group cursor-pointer flex flex-col items-center justify-center h-48 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 bg-transparent hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-all duration-300">
                                        <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
                                            <span className="material-symbols-outlined text-[24px]">add</span>
                                        </div>
                                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-300">New Notebook</span>
                                    </div>
                                );
                            }
                            return (
                                <div
                                    key={item.id}
                                    onClick={() => navigate(`/chat/${item.id}`)}
                                    className={`group relative flex flex-col justify-between h-48 p-5 rounded-2xl ${getColorClasses(item.colorTheme)} hover:shadow-md transition-shadow cursor-pointer`}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="w-10 h-10 flex items-center justify-center text-3xl">{item.icon}</div>
                                        <div className="relative">
                                            <button
                                                onClick={(e) => handleMenuToggle(e, item.id)}
                                                className={`text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-opacity ${activeMenuId === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                                            >
                                                <span className="material-symbols-outlined text-[20px]">more_vert</span>
                                            </button>

                                            {/* Dropdown Menu */}
                                            {activeMenuId === item.id && (
                                                <div ref={menuRef} className="absolute right-0 top-6 mt-1 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 py-1 z-20 animate-fade-in-up origin-top-right" style={{ animationDuration: '0.2s' }}>
                                                    <button onClick={(e) => { e.stopPropagation(); handleRenameClick(item.id); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                                                        <span className="material-symbols-outlined text-[16px]">edit</span> Rename
                                                    </button>
                                                    <button onClick={(e) => { e.stopPropagation(); handleDeleteClick(item.id); }} className="w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                                                        <span className="material-symbols-outlined text-[16px]">delete</span> Delete
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900 dark:text-gray-100 leading-tight mb-1 line-clamp-2">{item.title}</h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.date} • {item.sourcesCount} {item.sourcesCount === 1 ? 'source' : 'sources'}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    // List View
                    <div className="flex flex-col space-y-2">
                        {/* Header Row */}
                        <div className="hidden md:flex items-center px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800">
                            <div className="w-12"></div>
                            <div className="flex-1">Title</div>
                            <div className="w-32">Date</div>
                            <div className="w-24">Sources</div>
                            <div className="w-10"></div>
                        </div>
                        {sortedNotebooks.map((item, index) => {
                            if (item.type === 'new') return null;
                            return (
                                <div
                                    key={item.id}
                                    onClick={() => navigate(`/chat/${item.id}`)}
                                    className="group flex items-center p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
                                >
                                    <div className="w-12 flex justify-center text-2xl mr-4">
                                        {item.icon}
                                    </div>
                                    <div className="flex-1 min-w-0 pr-4">
                                        <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{item.title}</h3>
                                    </div>
                                    <div className="hidden md:block w-32 text-xs text-gray-500 dark:text-gray-400">
                                        {item.date}
                                    </div>
                                    <div className="hidden md:block w-24 text-xs text-gray-500 dark:text-gray-400">
                                        {item.sourcesCount} {item.sourcesCount === 1 ? 'source' : 'sources'}
                                    </div>
                                    <div className="w-10 flex justify-end relative">
                                        <button
                                            onClick={(e) => handleMenuToggle(e, item.id)}
                                            className={`text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-opacity ${activeMenuId === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                                        >
                                            <span className="material-symbols-outlined text-[20px]">more_vert</span>
                                        </button>

                                        {/* Dropdown Menu for List View */}
                                        {activeMenuId === item.id && (
                                            <div ref={menuRef} className="absolute right-0 top-8 mt-1 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 py-1 z-20 animate-fade-in-up origin-top-right" style={{ animationDuration: '0.2s' }}>
                                                <button onClick={(e) => { e.stopPropagation(); handleRenameClick(item.id); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-[16px]">edit</span> Rename
                                                </button>
                                                <button onClick={(e) => { e.stopPropagation(); handleDeleteClick(item.id); }} className="w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-[16px]">delete</span> Delete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>

            <div className="fixed bottom-6 right-6">
                <button className="flex items-center justify-center w-12 h-12 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-full shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700">
                    <span className="material-symbols-outlined">help</span>
                </button>
            </div>

            {/* Delete Confirmation Modal */}
            {itemToDelete && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] transition-opacity" onClick={() => setItemToDelete(null)}></div>
                    <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-sm w-full p-6 overflow-hidden">
                        <div className="flex flex-col items-center text-center">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Delete this myth?</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                                This action cannot be undone. This myth will be permanently removed from your workspace.
                            </p>
                            <div className="flex gap-3 w-full">
                                <button
                                    onClick={() => setItemToDelete(null)}
                                    className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-900 border border-red-200 dark:border-red-800 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 font-semibold rounded-xl transition-all"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WorkspacePage;