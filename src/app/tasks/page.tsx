"use client";
// src/app/tasks/page.tsx

import { Clock, Wrench, ArrowRight } from "lucide-react";

export default function TasksPage() {
  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4">
      <div className="max-w-md w-full text-center space-y-6">

        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center shadow-sm">
            <Wrench size={36} className="text-amber-500" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">
            Follow-up Tasks
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            This feature is currently under development and has been temporarily disabled.
          </p>
        </div>

        {/* Note Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-left space-y-1">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-wide flex items-center gap-1.5">
            <Clock size={12} />
            Coming in Next Release
          </p>
          <p className="text-sm text-amber-800 leading-relaxed">
            The Follow-up Tasks module — including Kanban board, task assignment, priority management, 
            and call linking — will be fully available in the upcoming release.
          </p>
        </div>

        {/* Planned Features */}
        <div className="bg-gray-50 border border-gray-100 rounded-xl px-5 py-4 text-left space-y-2">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">
            What&apos;s Coming
          </p>
          {[
            "Kanban board with drag-and-drop",
            "Task assignment to team members",
            "Priority levels (Urgent, High, Medium, Low)",
            "Link tasks directly to call logs",
            "Due date reminders & notifications",
            "Comments and activity feed per task",
          ].map((feature) => (
            <div key={feature} className="flex items-start gap-2">
              <ArrowRight size={13} className="text-indigo-400 mt-0.5 shrink-0" />
              <span className="text-sm text-gray-600">{feature}</span>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-xs text-gray-400">
          For any queries, please contact support.
        </p>
      </div>
    </div>
  );
}
