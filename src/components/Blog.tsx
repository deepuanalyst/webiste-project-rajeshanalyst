import React, { useState, useMemo } from 'react';
import { BLOGS } from '../data/portfolioData';
import { BookOpen, Calendar, Clock, ChevronLeft, Search, Filter, Share2, CornerDownRight, Check, CheckSquare } from 'lucide-react';

interface BlogProps {
  selectedPostId: string | null;
  setSelectedPostId: (id: string | null) => void;
}

export default function Blog({ selectedPostId, setSelectedPostId }: BlogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'Excel' | 'SQL' | 'Power BI' | 'Python' | 'Career Guidance'>('ALL');
  const [copiedLink, setCopiedLink] = useState(false);

  // Categories taxonomy list
  const categories: ('ALL' | 'Excel' | 'SQL' | 'Power BI' | 'Python' | 'Career Guidance')[] = [
    'ALL', 'Excel', 'SQL', 'Power BI', 'Python', 'Career Guidance'
  ];

  // Match the active selected post
  const activePost = useMemo(() => {
    return BLOGS.find((p) => p.id === selectedPostId) || null;
  }, [selectedPostId]);

  // Filter posts based on query and active tabs
  const filteredPosts = useMemo(() => {
    return BLOGS.filter((post) => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'ALL' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // High-fidelity simple markdown parser that styled headings, blockquotes, raw code blocks, and matrices beautifully!
  const renderMarkdownText = (rawMarkdown: string) => {
    const lines = rawMarkdown.split('\n');
    let isInsideCodeBlock = false;
    let codeLanguage = '';
    let codeLines: string[] = [];
    let isInsideTable = false;
    let tableHeaders: string[] = [];
    let tableRows: string[][] = [];

    const elements: React.ReactNode[] = [];

    lines.forEach((line, index) => {
      // 1. CHOOSE BETWEEN CODE BLOCK BOUNDARIES
      if (line.startsWith('```')) {
        if (isInsideCodeBlock) {
          // Close block and render custom neobrutalist IDE console
          isInsideCodeBlock = false;
          const codeText = codeLines.join('\n');
          elements.push(
            <div key={`code-${index}`} className="my-5 border-2 border-slate-950 font-mono text-xs bg-slate-950 text-slate-100 shadow-[3px_3px_0px_0px_#000] rounded-none overflow-hidden select-text text-left">
              <div className="bg-slate-900 px-4 py-1.5 text-[10px] text-slate-400 font-bold border-b border-slate-950 flex justify-between uppercase">
                <span>{codeLanguage || 'query_buffer.sql'}</span>
                <span>Active syntax</span>
              </div>
              <pre className="p-4 overflow-auto max-h-[300px] leading-relaxed select-text">
                <code>{codeText}</code>
              </pre>
            </div>
          );
          codeLines = [];
        } else {
          isInsideCodeBlock = true;
          codeLanguage = line.replace('```', '').trim();
        }
        return;
      }

      if (isInsideCodeBlock) {
        codeLines.push(line);
        return;
      }

      // 2. CHOOSE BETWEEN TABLE BOUNDARIES
      if (line.trim().startsWith('|')) {
        if (!isInsideTable) {
          isInsideTable = true;
          tableHeaders = line.split('|').map(s => s.trim()).filter(Boolean);
          tableRows = [];
        } else {
          // If it is the separator line e.g. | :--- | :--- | skip it
          if (line.includes(':---') || line.includes('---:')) {
            return;
          }
          const cells = line.split('|').map(s => s.trim()).filter(Boolean);
          if (cells.length > 0) {
            tableRows.push(cells);
          }
        }
        return;
      } else if (isInsideTable && !line.trim().startsWith('|')) {
        // Table is complete, push to elements
        isInsideTable = false;
        elements.push(
          <div key={`table-${index}`} className="my-5 overflow-x-auto border-2 border-slate-950 dark:border-slate-800 shadow-[3px_3px_0px_0px_#000000] dark:shadow-none">
            <table className="w-full text-left border-collapse bg-white dark:bg-slate-900 font-mono text-xs">
              <thead>
                <tr className="bg-slate-900 dark:bg-slate-950 text-white uppercase text-[10px] tracking-wider border-b-2 border-slate-950 dark:border-slate-800 font-bold">
                  {tableHeaders.map((header, i) => (
                    <th key={i} className="p-3 border-r border-slate-750 dark:border-slate-800">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-205 dark:divide-slate-800 text-slate-850 dark:text-slate-205">
                {tableRows.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-850">
                    {row.map((cell, j) => (
                      <td key={j} className="p-3 border-r border-slate-200 dark:border-slate-805 font-bold">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableHeaders = [];
        tableRows = [];
      }

      // 3. REGULAR HEADINGS, QUOTES, AND IMAGES
      const trimmed = line.trim();

      // Horizontal rules
      if (trimmed === '---') {
        elements.push(<hr key={index} className="my-6 border-slate-200 border-t-2" />);
        return;
      }

      // Heading 1
      if (trimmed.startsWith('# ')) {
        elements.push(
          <h1 key={index} className="text-2xl sm:text-3xl font-mono font-black uppercase text-slate-950 dark:text-white mt-6 mb-3 border-b-2 border-slate-950 pb-1.5">
            {trimmed.replace('# ', '')}
          </h1>
        );
        return;
      }

      // Heading 2
      if (trimmed.startsWith('## ')) {
        elements.push(
          <h2 key={index} className="text-xl font-mono font-black uppercase text-slate-950 dark:text-white mt-6 mb-3 flex items-center gap-1">
            <CornerDownRight className="h-4 w-4 text-blue-600" />
            {trimmed.replace('## ', '')}
          </h2>
        );
        return;
      }

      // Heading 3
      if (trimmed.startsWith('### ')) {
        elements.push(
          <h3 key={index} className="text-base font-mono font-bold uppercase text-blue-600 dark:text-blue-400 mt-5 mb-2">
            {trimmed.replace('### ', '')}
          </h3>
        );
        return;
      }

      // Heading 4
      if (trimmed.startsWith('#### ')) {
        elements.push(
          <h4 key={index} className="text-sm font-mono font-black uppercase text-slate-800 dark:text-slate-200 mt-4 mb-2">
            {trimmed.replace('#### ', '')}
          </h4>
        );
        return;
      }

      // Inline Images
      if (trimmed.startsWith('![') && trimmed.includes('](')) {
        const altText = trimmed.substring(trimmed.indexOf('[') + 2, trimmed.indexOf(']'));
        const imageUrl = trimmed.substring(trimmed.indexOf('(') + 1, trimmed.indexOf(')'));
        elements.push(
          <div key={index} className="my-6 border-2 border-slate-950 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white p-2.5">
            <img src={imageUrl} alt={altText} className="w-full h-auto object-cover max-h-[350px]" referrerPolicy="no-referrer" />
            <p className="text-[10px] text-slate-500 font-mono text-center mt-2 uppercase font-bold">{altText}</p>
          </div>
        );
        return;
      }

      // Blockquotes
      if (trimmed.startsWith('> ')) {
        elements.push(
          <blockquote key={index} className="my-4 border-l-4 border-blue-600 bg-slate-100 dark:bg-slate-900 text-slate-705 dark:text-slate-300 p-4 font-sans text-xs italic font-semibold">
            {trimmed.replace('> ', '')}
          </blockquote>
        );
        return;
      }

      // Bullet Lists
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const cleanContent = trimmed.substring(2);
        elements.push(
          <div key={index} className="pl-4 flex items-start gap-2 text-xs font-sans text-slate-700 dark:text-slate-300 leading-relaxed mb-1.5">
            <span className="text-blue-600 font-bold font-mono">▸</span>
            <span>{parseInlineStyles(cleanContent)}</span>
          </div>
        );
        return;
      }

      // Number Lists
      if (/^\d+\.\s/.test(trimmed)) {
        const orderNum = trimmed.match(/^\d+/)?.[0];
        const cleanContent = trimmed.replace(/^\d+\.\s/, '');
        elements.push(
          <div key={index} className="pl-4 flex items-start gap-2 text-xs font-sans text-slate-700 dark:text-slate-300 leading-relaxed mb-1.5">
            <span className="font-mono text-xs font-black text-blue-600">{orderNum}.</span>
            <span>{parseInlineStyles(cleanContent)}</span>
          </div>
        );
        return;
      }

      // Empty Lines
      if (trimmed === '') {
        return;
      }

      // Fallback Paragraph with parsed bold / code spans
      elements.push(
        <p key={index} className="text-xs sm:text-sm font-sans text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          {parseInlineStyles(trimmed)}
        </p>
      );
    });

    return elements;
  };

  // Turn inline **text** and `code` into React JSX
  const parseInlineStyles = (text: string) => {
    let parts: React.ReactNode[] = [text];

    // parse bold first e.g. **bold-text**
    const boldRegex = /\*\*(.*?)\*\*/g;
    if (boldRegex.test(text)) {
      parts = [];
      const splits = text.split(/\*\*(.*?)\*\*/g);
      splits.forEach((txt, idx) => {
        if (idx % 2 === 1) {
          parts.push(<strong key={`bold-${idx}`} className="font-bold font-sans text-slate-950 dark:text-white bg-amber-50/40 dark:bg-slate-800 px-0.5">{txt}</strong>);
        } else {
          parts.push(txt);
        }
      });
    }

    // parse inline code spans e.g. `col_name`
    const inlineCodeRegex = /`(.*?)`/g;
    const finalParts: React.ReactNode[] = [];
    
    parts.forEach((part, index) => {
      if (typeof part === 'string' && inlineCodeRegex.test(part)) {
        const splits = part.split(/`(.*?)`/g);
        splits.forEach((txt, idx) => {
          if (idx % 2 === 1) {
            finalParts.push(
              <code key={`icode-${idx}`} className="font-mono text-[11px] bg-slate-100 dark:bg-slate-850 border border-slate-300 dark:border-slate-800 px-1 py-0.25 text-rose-600 dark:text-rose-400 font-bold uppercase rounded-none select-text">
                {txt}
              </code>
            );
          } else {
            finalParts.push(txt);
          }
        });
      } else {
        finalParts.push(part);
      }
    });

    return finalParts.length > 0 ? finalParts : parts;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20 select-none">
      
      {/* CASE A: DETAILED SINGLE ARTICLE DISPLAY */}
      {activePost ? (
        <div className="space-y-6">
          <button
            onClick={() => setSelectedPostId(null)}
            className="flex items-center space-x-1 font-mono text-xs font-bold uppercase text-slate-505 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 border-2 border-slate-950 dark:border-slate-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:cursor-pointer select-none"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span>Back to All Guides</span>
          </button>

          <article className="bg-white dark:bg-slate-900 border-4 border-slate-950 dark:border-slate-850 p-6 sm:p-10 shadow-[8px_8px_0px_0px_#000] dark:shadow-none space-y-6 max-w-4xl">
            {/* Header telemetry fields */}
            <div className="space-y-3 border-b border-slate-205 dark:border-slate-800 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-black bg-blue-600 text-white border border-slate-950 px-2.5 py-0.5 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] uppercase">
                  {activePost.category}
                </span>
                <span className="font-mono text-[10px] text-slate-500 font-bold uppercase flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-blue-600" />
                  {activePost.readTime}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-mono font-black text-slate-950 dark:text-white uppercase leading-tight select-text">
                {activePost.title}
              </h1>
              <p className="font-mono text-xs text-slate-500 font-bold uppercase">
                PUBLISHED DATE: {activePost.publishedDate} • AUTHOR: {activePost.author.name}
              </p>
            </div>

            {/* Optional Banner Image */}
            {activePost.image && (
              <div className="border-2 border-slate-950">
                <img src={activePost.image} alt={activePost.title} className="w-full h-auto object-cover max-h-[360px]" referrerPolicy="no-referrer" />
              </div>
            )}

            {/* Custom Styled Markdown Output Details */}
            <div className="prose border-t border-slate-100 dark:border-slate-800 pt-4 select-text">
              {renderMarkdownText(activePost.content)}
            </div>

            {/* Bottom Sharing Action Panel */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-wrap gap-4 items-center justify-between font-mono text-xs">
              <span className="text-slate-400 font-bold uppercase">End of Analytical Guide</span>
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 border-2 border-slate-950 dark:border-slate-700 bg-[#FFD1E3] dark:bg-slate-900 text-slate-950 dark:text-white px-4 py-2 font-bold shadow-[2px_2px_0px_0px_#000] hover:cursor-pointer hover:translate-y-[-1px] active:translate-y-[1px] active:shadow-none transition-all uppercase text-[10px]"
              >
                <Share2 className="h-4 w-4" />
                <span>{copiedLink ? 'Link Copied To Clipboard!' : 'Share This Playbook'}</span>
              </button>
            </div>
          </article>
        </div>
      ) : (
        /* CASE B: ALL ARTICLES GRID SELECTION */
        <div className="space-y-8">
          
          {/* Header titles */}
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-mono font-black uppercase text-blue-600 bg-blue-50 dark:bg-blue-950/40 border border-slate-250 dark:border-slate-800 px-3 py-1">
              Data Guides Shelf
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-slate-950 dark:text-white font-mono tracking-tight">
              SQL JOINs, Excel XLOOKUP & Power Query Manuals
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
              Browse step-by-step documentation detailing DAX measures, relational schema designs, organizational career tips, and data sanitisation methodologies with mock codebases.
            </p>
          </div>

          {/* Filtering Widgets and search bar */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50 dark:bg-slate-900 p-4 border-2 border-slate-950 dark:border-slate-850 shadow-[3px_3px_0px_0px_#000000] dark:shadow-none">
            
            {/* Category Slicers */}
            <div className="flex flex-wrap gap-1.5 w-full lg:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 font-mono text-[10px] font-bold uppercase border-2 hover:cursor-pointer select-none transition-colors ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white border-slate-950'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-950 hover:bg-slate-55'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Direct query search */}
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search manual title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-slate-850 pl-9 pr-4 py-2 border-2 border-slate-950 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-mono font-bold uppercase rounded-none focus:outline-none focus:ring-1 focus:ring-blue-600 shadow-[1px_1px_0px_0px_#000] placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Posts Grid List */}
          {filteredPosts.length === 0 ? (
            <div className="p-16 border-2 border-dashed border-slate-400 text-center space-y-2">
              <BookOpen className="h-8 w-8 text-slate-405 mx-auto animate-bounce" />
              <p className="font-mono text-sm uppercase text-slate-550 font-black">Memory Registers Empty</p>
              <p className="text-xs text-slate-400 font-sans">No matching manual records found. Clear filters or update lookup query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white dark:bg-slate-900 border-2 border-slate-950 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-none p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center font-mono text-[9px] w-full border-b border-slate-100 dark:border-slate-800 pb-1.5">
                      <span className="bg-slate-905 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-300 font-mono font-black uppercase px-2 py-0.5">
                        {post.category}
                      </span>
                      <span className="text-slate-455 font-bold uppercase">{post.publishedDate}</span>
                    </div>

                    <h3 className="font-mono font-black text-xs sm:text-sm uppercase text-slate-950 dark:text-slate-100 leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => {
                        setSelectedPostId(post.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full bg-slate-950 dark:bg-slate-800 hover:bg-slate-800 text-white font-mono text-[10px] uppercase font-bold py-2 border border-slate-950 dark:border-slate-700 text-center transition-all hover:cursor-pointer"
                    >
                      Inspect Structured Playbook →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

    </div>
  );
}
