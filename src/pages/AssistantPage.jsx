import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, Send, Info } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

const SUGGESTED_PROMPTS = [
  'Explain this opportunity in simple English.',
  'Help me prepare for this internship.',
  'Create a resume checklist.',
  'What skills should I learn next?',
  'Help me draft a cover letter.',
];

function generateDemoReply(prompt, profile, opportunity) {
  const p = prompt.toLowerCase();
  const name = profile?.name || 'Student';
  const matched = opportunity.match.matchedSkills;
  const missing = opportunity.match.missingSkills;

  if (p.includes('simple english') || p.includes('explain')) {
    return `[Demo Response] Here is "${opportunity.title}" in simple English:\n\n• Who is offering it: ${opportunity.organization} (${opportunity.workMode}, ${opportunity.paidStatus}).\n• What you will do: ${opportunity.description}\n• Your current fit: You already have ${matched.length > 0 ? matched.join(', ') : 'relevant foundational skills'}.\n• Deadline: ${opportunity.deadline}. Always double-check the official ${opportunity.organization} page before applying.`;
  }

  if (p.includes('resume')) {
    return `[Demo Response] Resume Checklist for ${opportunity.title}:\n\n1. Highlight your matching skills at the top: ${matched.length > 0 ? matched.join(', ') : opportunity.skills.slice(0, 3).join(', ')}.\n2. Add 1–2 concrete projects (include GitHub links) showing ${opportunity.skills[0] || 'your core skill'}.\n3. Mention your education clearly: ${profile.degree} in ${profile.branch} (Year ${profile.currentYear}).\n4. Keep it to 1 clean page in PDF format.\n5. Prepare required documents: ${opportunity.requiredDocuments.join(', ')}.`;
  }

  if (p.includes('skill') || p.includes('learn next')) {
    return `[Demo Response] Next Skills for ${name}:\n\n• You already have: ${matched.length > 0 ? matched.join(', ') : 'none of the listed skills yet'}.\n• Missing or suggested skills for this role: ${missing.length > 0 ? missing.join(', ') : 'You already cover the listed skills!'}.\n• Recommended action: ${opportunity.suggestedProjects?.[0] || `Build one small project using ${missing[0] || opportunity.skills[0]} and push it to GitHub.`}`;
  }

  if (p.includes('cover letter')) {
    return `[Demo Response] Draft Cover Letter for ${name}:\n\nDear ${opportunity.organization} Team,\n\nI am ${name}, a Year ${profile.currentYear} ${profile.degree} (${profile.branch}) student at ${profile.college || 'my college'}. I am excited to apply for the ${opportunity.title}.\n\nThrough my coursework and self-learning, I have built skills in ${profile.skills.slice(0, 4).join(', ') || 'programming and problem-solving'}. I am particularly drawn to this opportunity because of my interest in ${profile.interests.slice(0, 2).join(' and ') || opportunity.category}.\n\nThank you for considering my application.\n\nSincerely,\n${name}`;
  }

  return `[Demo Response] Preparation Plan for ${opportunity.title}:\n\n1. Eligibility status: ${opportunity.match.eligibility.overallStatus}.\n2. Focus on bridging: ${missing.length > 0 ? missing.join(', ') : 'portfolio polish & mock interviews'}.\n3. Complete your 6-item checklist before ${opportunity.deadline}.\n\n(Note: This is an interactive demo response. Connect an LLM API key in /server/.env for live AI generation.)`;
}

export function AssistantPage() {
  const { profile, opportunities } = useApp();
  const [searchParams] = useSearchParams();
  const [selectedOppId, setSelectedOppId] = useState(searchParams.get('opp') || opportunities[0]?.id || 'opp-001');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am the PathBridge Demo Application Assistant. Choose an opportunity above and click a prompt or type your question below.',
    },
  ]);
  const chatEndRef = React.useRef(null);

  useEffect(() => {
    const oppParam = searchParams.get('opp');
    if (oppParam) setSelectedOppId(oppParam);
  }, [searchParams]);

  // Auto-scroll chat to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const selectedOpp = opportunities.find((o) => o.id === selectedOppId) || opportunities[0];

  const sendPrompt = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateDemoReply(trimmed, profile, selectedOpp);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply },
    ]);
    setInput('');
  };

  return (
    <AppShell
      title="AI Application Assistant"
      subtitle="Interactive demo assistant for simplifying eligibility, drafting cover letters, and planning preparation."
    >
      <div className="space-y-4">
        {/* Demo Notice Banner */}
        <div className="rounded-xl border border-[#A78BFA]/35 bg-[#1D2951] px-4 py-3 flex items-start gap-2.5 text-xs text-[#C4CDE7]">
          <Info className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
          <span>
            <strong className="text-[#F5F5F5]">Demo Mode Notice:</strong> Responses below are generated locally by PathBridge&apos;s rule-based demo assistant using your profile and selected opportunity. No live AI API key is exposed in the frontend; backend endpoint <code className="font-semibold text-[#F5F5F5]">POST /api/assistant</code> is ready in <code className="font-semibold text-[#F5F5F5]">/server</code>.
          </span>
        </div>

        {/* Context Selector + Suggested Prompts */}
        <div className="rounded-xl border border-[#343434] bg-[#242424] p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label htmlFor="ai-opp" className="text-xs font-semibold text-[#F5F5F5] shrink-0">
              Opportunity context:
            </label>
            <select
              id="ai-opp"
              value={selectedOpp.id}
              onChange={(e) => setSelectedOppId(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] focus:outline-none focus:border-[#3B82F6]"
            >
              {opportunities.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.title} — {o.organization}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendPrompt(prompt)}
                className="px-3 py-1.5 rounded-lg border border-[#A78BFA]/35 bg-[#A78BFA]/10 text-xs font-medium text-[#C4CDE7] hover:bg-[#A78BFA]/20 hover:text-[#F5F5F5] transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="rounded-xl border border-[#343434] bg-[#242424] flex flex-col h-[460px]">
          <div className="flex-1 p-5 overflow-y-auto space-y-4" aria-live="polite" aria-label="Conversation history">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#313D68] border border-[#56648C] text-[#F5F5F5]'
                      : 'bg-[#2B2B2B] border border-[#343434] text-[#F5F5F5]'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#A78BFA] mb-1">
                      <Sparkles className="w-3 h-3" /> PathBridge Demo Assistant
                    </span>
                  )}
                  <div>{msg.text}</div>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            className="p-3 border-t border-[#343434] bg-[#181818] rounded-b-xl flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about eligibility, resume tips, interview prep..."
              aria-label="Ask AI assistant"
              className="flex-1 px-3.5 py-2 rounded-lg bg-[#242424] border border-[#343434] text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#A78BFA]/30 focus:border-[#A78BFA]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-4 h-4" /> Send
            </button>
          </form>
        </div>
      </div>
    </AppShell>
  );
}
