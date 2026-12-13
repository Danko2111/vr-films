import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { CSSProperties, ReactNode } from "react";
import { siteConfig } from "@/config/site";
import type { ContactSubmission } from "@/lib/contact/schema";

export const NOT_SPECIFIED = "Not specified";

/**
 * Sent to the studio inbox when someone submits the website contact form.
 * Styles are inline because email clients ignore most stylesheets.
 */
export function ContactNotificationEmail({ name, email, projectType, message }: ContactSubmission) {
  const project = projectType || NOT_SPECIFIED;

  return (
    <Html lang="en">
      <Head />
      <Preview>{`${name}: ${message.slice(0, 120)}`}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section style={styles.header}>
            <Text style={styles.wordmark}>{siteConfig.name}</Text>
          </Section>

          <Section style={styles.card}>
            <Text style={styles.eyebrow}>{"// New enquiry"}</Text>
            <Text style={styles.title}>{name} wants to work together</Text>

            <Section style={styles.details}>
              <DetailRow label="Name" value={name} />
              <DetailRow
                label="Email"
                value={
                  <Link href={`mailto:${email}`} style={styles.link}>
                    {email}
                  </Link>
                }
              />
              <DetailRow label="Project type" value={project} />
            </Section>

            <Text style={styles.label}>Message</Text>
            <Text style={styles.message}>{message}</Text>

            <Button href={`mailto:${email}?subject=${encodeURIComponent("Re: your enquiry")}`} style={styles.button}>
              Reply to {name}
            </Button>
          </Section>

          <Hr style={styles.rule} />
          <Text style={styles.footer}>
            Sent from the contact form on{" "}
            <Link href={siteConfig.url} style={styles.footerLink}>
              {new URL(siteConfig.url).host}
            </Link>
            . Replying to this email goes straight to {name}.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <table role="presentation" width="100%" cellPadding={0} cellSpacing={0} style={styles.row}>
      <tbody>
        <tr>
          <td style={styles.rowLabel}>{label}</td>
          <td style={styles.rowValue}>{value}</td>
        </tr>
      </tbody>
    </table>
  );
}

/** Sample data for previews. */
ContactNotificationEmail.PreviewProps = {
  name: "Jordan Lee",
  email: "jordan@example.com",
  projectType: "Brand Video",
  message:
    "Hi Ethan,\n\nWe're opening a second location in Burnaby this spring and would love a short cinematic piece for our website and socials.\n\nCould we chat next week?",
} satisfies ContactSubmission;

export default ContactNotificationEmail;

const font =
  "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const styles = {
  body: { backgroundColor: "#e1e8ed", margin: 0, padding: "32px 0", fontFamily: font },
  container: { maxWidth: "560px", margin: "0 auto", padding: "0 16px" },
  header: { backgroundColor: "#080808", borderRadius: "14px 14px 0 0", padding: "24px 32px" },
  wordmark: {
    margin: 0,
    color: "#ffffff",
    fontFamily: "Philosopher, Georgia, 'Times New Roman', serif",
    fontSize: "20px",
    fontWeight: 700,
    letterSpacing: "2px",
    textTransform: "uppercase",
  },
  card: { backgroundColor: "#ffffff", borderRadius: "0 0 14px 14px", padding: "32px" },
  eyebrow: {
    margin: "0 0 8px",
    color: "#888888",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "3px",
    textTransform: "uppercase",
  },
  title: { margin: "0 0 24px", color: "#0a0a0a", fontSize: "22px", fontWeight: 800, lineHeight: "1.3" },
  details: { borderTop: "1px solid #ececec", marginBottom: "24px" },
  row: { borderBottom: "1px solid #ececec" },
  rowLabel: {
    width: "120px",
    padding: "12px 0",
    color: "#888888",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    verticalAlign: "top",
  },
  rowValue: { padding: "12px 0", color: "#111111", fontSize: "14px", fontWeight: 600 },
  label: {
    margin: "0 0 8px",
    color: "#888888",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
  },
  message: {
    margin: "0 0 28px",
    padding: "16px 18px",
    backgroundColor: "#f5f7f9",
    borderRadius: "8px",
    color: "#222222",
    fontSize: "15px",
    lineHeight: "1.6",
    whiteSpace: "pre-wrap",
  },
  button: {
    backgroundColor: "#080808",
    borderRadius: "6px",
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "2px",
    textTransform: "uppercase",
    padding: "14px 24px",
  },
  link: { color: "#111111", textDecoration: "underline" },
  rule: { borderColor: "#c2d0db", margin: "24px 0 16px" },
  footer: { margin: 0, color: "#6b7a86", fontSize: "12px", lineHeight: "1.5", textAlign: "center" },
  footerLink: { color: "#6b7a86", textDecoration: "underline" },
} satisfies Record<string, CSSProperties>;
