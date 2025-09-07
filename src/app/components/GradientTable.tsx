
"use client";
import React, { useState } from 'react';
import Table from './Table';

const GradientTable = () => {
    const [showAll, setShowAll] = useState(false);

    return (
        <div className="rounded-lg border border-gray-300 p-4 bg-white/80 shadow">
            <h2 className="mb-4 text-lg font-bold">商品一覧</h2>
            {/* Tailwindで直接mask-imageを指定できないため、styleプロパティを使用します */}
            <div
                className={
                  showAll
                    ? 'relative'
                    : 'relative h-[300px] overflow-hidden'
                }
                style={
                  showAll
                    ? undefined
                    : {
                        maskImage: 'linear-gradient(to bottom, black 10%, transparent 90%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 10%, transparent 90%)',
                      }
                }
            >
                <Table />
            </div>
            <button
                className="mt-4 w-full rounded-lg border border-gray-400 bg-white/90 py-2 font-semibold shadow hover:bg-gray-100 transition"
                onClick={() => setShowAll((prev) => !prev)}
            >
                {showAll ? '閉じる' : 'すべて表示'}
            </button>
        </div>
    );
}

export default GradientTable;