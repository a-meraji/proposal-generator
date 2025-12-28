"use client";

import { Document, Page, Text, View } from "@react-pdf/renderer";
import { ProposalData } from "@/types/proposal";
import { styles } from "@/lib/pdf/styles";

// Unicode bidirectional markers for RTL text
const RLE = "\u202B"; // Right-to-Left Embedding
const PDF = "\u202C"; // Pop Directional Formatting

// Helper function to wrap text with RTL markers
const rtl = (text: string | number): string => {
  return `${RLE}${text}${PDF}`;
};

interface ProposalPDFDocumentProps {
  proposal: ProposalData;
}

export function ProposalPDFDocument({ proposal }: ProposalPDFDocumentProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page} wrap>
        {/* Title */}
        <Text style={styles.title}>{rtl(proposal.projectInfo.title)}</Text>

        {/* Project Goal Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{rtl("هدف پروژه")}</Text>
          {proposal.projectInfo.description.split('\n').map((line, index) => (
            <Text key={index} style={styles.descriptionText} wrap>
              {rtl(line || '\u00A0')}
            </Text>
          ))}
          {proposal.projectInfo.goals.length > 0 && (
            <View style={styles.list}>
              {proposal.projectInfo.goals.map((goal, index) => (
                <Text key={index} style={styles.listItem} wrap>
                  {rtl(`${goal} ${index + 1}.`)}
                </Text>
              ))}
            </View>
          )}
          {proposal.projectInfo.client && (
            <Text style={styles.paragraph} wrap>
              {rtl(`کارفرما: ${proposal.projectInfo.client}`)}
            </Text>
          )}
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{rtl("امکانات سیستم")}</Text>
          {proposal.features.map((feature, index) => (
            <View key={feature.id} style={styles.highlightBox}>
              <Text style={styles.highlightBoxTitle}>
                {rtl(`${feature.title} ${index + 1}.`)}
              </Text>
              <View style={styles.list}>
                {feature.items.map((item, itemIndex) => (
                  <Text key={itemIndex} style={styles.listItem} wrap>
                    {rtl(`${item} •`)}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Timeline Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{rtl("زمان‌بندی پروژه")}</Text>
          <View style={styles.table}>
            <View style={[styles.tableRow, styles.tableHeader]}>
              <View style={[styles.tableHeaderCell, { flex: 1 }]}>
                <Text>{rtl("مدت")}</Text>
              </View>
              <View style={[styles.tableHeaderCell, { flex: 3 }]}>
                <Text>{rtl("امکانات")}</Text>
              </View>
              <View style={[styles.tableHeaderCell, { flex: 1 }]}>
                <Text>{rtl("فاز")}</Text>
              </View>
            </View>
            {proposal.timeline.map((phase, index) => (
              <View
                key={phase.id}
                style={[
                  styles.tableRow,
                  index % 2 === 0 ? styles.tableRowOdd : styles.tableRowEven,
                ]}
              >
                <View style={[styles.tableCell, { flex: 1 }]}>
                  <Text>{rtl(phase.duration)}</Text>
                </View>
                <View style={[styles.tableCell, { flex: 3 }]}>
                  <Text wrap>{rtl(phase.description)}</Text>
                </View>
                <View style={[styles.tableCell, { flex: 1 }]}>
                  <Text style={styles.bold}>{rtl(phase.name)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Cost Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{rtl("هزینه پروژه")}</Text>
          <Text style={styles.totalAmount}>
            {rtl(`قیمت کل پروژه: ${proposal.paymentPlan.totalAmount} ${proposal.paymentPlan.currency}`)}
          </Text>
          <Text style={[styles.paragraph, styles.center, styles.bold]}>{rtl("نحوه پرداخت")}</Text>
          <View style={styles.table}>
            <View style={[styles.tableRow, styles.tableHeader]}>
              <View style={[styles.tableHeaderCell, { flex: 1 }]}>
                <Text>{rtl("مبلغ")}</Text>
              </View>
              <View style={[styles.tableHeaderCell, { flex: 2 }]}>
                <Text>{rtl("زمان پرداخت")}</Text>
              </View>
              <View style={[styles.tableHeaderCell, { flex: 2 }]}>
                <Text>{rtl("مرحله پرداخت")}</Text>
              </View>
            </View>
            {proposal.paymentPlan.stages.map((stage, index) => (
              <View
                key={stage.id}
                style={[
                  styles.tableRow,
                  index % 2 === 0 ? styles.tableRowOdd : styles.tableRowEven,
                ]}
              >
                <View style={[styles.tableCell, { flex: 1 }]}>
                  <Text style={styles.bold}>{rtl(stage.amount)}</Text>
                </View>
                <View style={[styles.tableCell, { flex: 2 }]}>
                  <Text wrap>{rtl(stage.timing)}</Text>
                </View>
                <View style={[styles.tableCell, { flex: 2 }]}>
                  <Text style={styles.bold}>{rtl(stage.label)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Deliverables Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{rtl("تحویلی‌های پروژه")}</Text>
          <View style={styles.list}>
            {proposal.deliverables.map((deliverable) => (
              <Text key={deliverable.id} style={styles.listItem} wrap>
                {rtl(`${deliverable.text} •`)}
              </Text>
            ))}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text>{rtl("تهیه شده توسط آژانس توسعه آماج")}</Text>
          <View style={styles.footerLink}>
            <Text style={{ color: "#ffffff" }}>amaj.agency</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
