import React, { useState, useEffect } from "react";
import { getCommentsFn, addCommentFn, type QuestionComment } from "../lib/comments";
import { MessageCircle, Send, User } from "lucide-react";

export function QuestionComments({ cardId }: { cardId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [comments, setComments] = useState<QuestionComment[]>([]);
  const [loading, setLoading] = useState(false);
  const [body, setBody] = useState("");
  const [authorName, setAuthorName] = useState("");

  useEffect(() => {
    // Load saved name
    const savedName = localStorage.getItem("study_mate_author_name");
    if (savedName) {
      setAuthorName(savedName);
    } else {
      const defaultName = "סטודנט_" + Math.floor(Math.random() * 10000);
      setAuthorName(defaultName);
      localStorage.setItem("study_mate_author_name", defaultName);
    }
  }, []);

  const fetchComments = async () => {
    setLoading(true);
    try {
      const data = await getCommentsFn({ data: cardId });
      setComments(data || []);
    } catch (e) {
      console.error(e);
      setComments([]);
    }
    setLoading(false);
  };

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      fetchComments();
    } else {
      setIsOpen(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim() || !authorName.trim()) return;

    localStorage.setItem("study_mate_author_name", authorName);
    const newCommentBody = body.trim();
    setBody("");

    // Optimistic update
    const optimisticComment: QuestionComment = {
      id: "temp-" + Date.now(),
      cardId,
      authorName,
      body: newCommentBody,
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => [...prev, optimisticComment]);

    try {
      await addCommentFn({ data: { cardId, authorName, body: newCommentBody } });
      await fetchComments();
    } catch (e) {
      console.error(e);
      alert("שגיאה בשמירת התגובה.");
    }
  };

  return (
    <div className="mt-4 border-t border-slate-200 dark:border-slate-800 pt-4">
      <button
        onClick={handleOpen}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
      >
        <MessageCircle size={16} />
        {isOpen ? "סגור דיון" : "דיון ותגובות על השאלה"}
      </button>

      {isOpen && (
        <div className="mt-4 space-y-4">
          {loading ? (
            <p className="text-sm text-slate-500">טוען תגובות...</p>
          ) : comments.length === 0 ? (
            <p className="text-sm text-slate-500">אין עדיין תגובות לשאלה זו. היה הראשון להגיב!</p>
          ) : (
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-sm"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <User size={14} className="text-slate-400" />
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {comment.authorName}
                    </span>
                    <span className="text-xs text-slate-400 ml-auto">
                      {new Date(comment.createdAt).toLocaleDateString("he-IL")}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap leading-relaxed">
                    {comment.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="שם לתצוגה"
                className="text-sm w-32 px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500"
                maxLength={30}
              />
            </div>
            <div className="flex gap-2">
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="הוסף הסבר, דיווח על טעות או הארה..."
                className="flex-1 resize-none text-sm px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500 h-10 min-h-[40px]"
                maxLength={1000}
                rows={1}
              />
              <button
                type="submit"
                disabled={!body.trim()}
                className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
