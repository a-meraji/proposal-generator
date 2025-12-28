"use client";

import { ProposalData } from "@/types/proposal";
import { Card } from "@/components/ui/card";

interface ProposalPreviewProps {
  proposal: ProposalData;
}

export function ProposalPreview({ proposal }: ProposalPreviewProps) {
  return (
    <div className="space-y-8 bg-white p-8 rounded-lg shadow-lg" dir="rtl">
      {/* Title */}
      <div className="text-center border-b-4 border-iconic pb-5 mb-8">
        <h1 className="text-3xl font-bold text-iconic">
          {proposal.projectInfo.title}
        </h1>
      </div>

      {/* Project Goal */}
      <Card className="p-6 border-2 border-iconic2 shadow-[3px_3px_0_0_#422800]">
        <h2 className="text-2xl font-bold text-iconic mb-4 border-r-4 border-iconic pr-3 text-right">
          هدف پروژه
        </h2>
        <div className="space-y-4">
          <p className="text-brown-text text-right whitespace-pre-wrap">{proposal.projectInfo.description}</p>
          {proposal.projectInfo.goals.length > 0 && (
            <ol className="list-decimal list-outside space-y-2 pr-6" dir="rtl">
              {proposal.projectInfo.goals.map((goal, index) => (
                <li key={index} className="text-brown-text text-right">{goal}</li>
              ))}
            </ol>
          )}
          {proposal.projectInfo.client && (
            <p className="mt-4 text-right">
              <strong>کارفرما:</strong> {proposal.projectInfo.client}
            </p>
          )}
        </div>
      </Card>

      {/* Features */}
      <Card className="p-6 border-2 border-iconic2 shadow-[3px_3px_0_0_#422800]">
        <h2 className="text-2xl font-bold text-iconic mb-4 border-r-4 border-iconic pr-3 text-right">
          امکانات سیستم
        </h2>
        <div className="space-y-4">
          {proposal.features.map((feature, index) => (
            <div
              key={feature.id}
              className="bg-peach-card p-5 rounded-lg border border-iconic2 shadow-[3px_3px_0_0_#422800]"
            >
              <h3 className="text-xl font-bold text-iconic mb-3 text-right">
                {index + 1}. {feature.title}
              </h3>
              <ul className="list-disc list-outside space-y-2 pr-6" dir="rtl">
                {feature.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-brown-text text-right">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      {/* Timeline */}
      <Card className="p-6 border-2 border-iconic2 shadow-[3px_3px_0_0_#422800]">
        <h2 className="text-2xl font-bold text-iconic mb-4 border-r-4 border-iconic pr-3 text-right">
          زمان‌بندی پروژه
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-2 border-iconic2 border-collapse" dir="rtl">
            <thead className="bg-iconic text-white">
              <tr>
                <th className="border-2 border-iconic2 p-3 text-right">فاز</th>
                <th className="border-2 border-iconic2 p-3 text-right">امکانات</th>
                <th className="border-2 border-iconic2 p-3 text-right">مدت</th>
              </tr>
            </thead>
            <tbody>
              {proposal.timeline.map((phase, index) => (
                <tr key={phase.id} className={index % 2 === 0 ? "bg-white" : "bg-light-peach"}>
                  <td className="border border-gray-300 p-3 font-bold text-right">{phase.name}</td>
                  <td className="border border-gray-300 p-3 text-right">{phase.description}</td>
                  <td className="border border-gray-300 p-3 text-right">{phase.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Cost */}
      <Card className="p-6 border-2 border-iconic2 shadow-[3px_3px_0_0_#422800]">
        <h2 className="text-2xl font-bold text-iconic mb-4 border-r-4 border-iconic pr-3 text-right">
          هزینه پروژه
        </h2>
        <div className="space-y-4">
          <p className="text-center text-xl font-bold text-iconic">
            قیمت کل پروژه: {proposal.paymentPlan.totalAmount} {proposal.paymentPlan.currency}
          </p>
          <div className="mt-6">
            <h3 className="text-lg font-bold mb-4 text-center">نحوه پرداخت</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-2 border-iconic2 border-collapse" dir="rtl">
                <thead className="bg-iconic text-white">
                  <tr>
                    <th className="border-2 border-iconic2 p-3 text-right">مرحله پرداخت</th>
                    <th className="border-2 border-iconic2 p-3 text-right">زمان پرداخت</th>
                    <th className="border-2 border-iconic2 p-3 text-right">مبلغ</th>
                  </tr>
                </thead>
                <tbody>
                  {proposal.paymentPlan.stages.map((stage, index) => (
                    <tr key={stage.id} className={index % 2 === 0 ? "bg-white" : "bg-light-peach"}>
                      <td className="border border-gray-300 p-3 font-bold text-right">{stage.label}</td>
                      <td className="border border-gray-300 p-3 text-right">{stage.timing}</td>
                      <td className="border border-gray-300 p-3 font-bold text-right">{stage.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Card>

      {/* Deliverables */}
      <Card className="p-6 border-2 border-iconic2 shadow-[3px_3px_0_0_#422800]">
        <h2 className="text-2xl font-bold text-iconic mb-4 border-r-4 border-iconic pr-3 text-right">
          تحویلی‌های پروژه
        </h2>
        <ul className="list-disc list-outside space-y-2 pr-6" dir="rtl">
          {proposal.deliverables.map((deliverable) => (
            <li key={deliverable.id} className="text-brown-text text-right">{deliverable.text}</li>
          ))}
        </ul>
      </Card>

      {/* Footer */}
      <div className="text-center pt-8 border-t-4 border-iconic mt-8">
        <p className="text-brown-text mb-4">تهیه شده توسط آژانس توسعه آماج</p>
        <a
          href="https://amaj.agency"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-iconic hover:bg-iconic-hover text-white px-6 py-3 rounded-lg font-bold shadow-[3px_3px_0_0_#422800] transition-all"
        >
          amaj.agency
        </a>
      </div>
    </div>
  );
}

