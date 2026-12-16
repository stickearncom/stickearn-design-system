import { createRoot } from "react-dom/client"
import "@stickearn/ui/styles.css"
import { Button } from "@stickearn/ui/components/button"
import { Badge } from "@stickearn/ui/components/badge"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@stickearn/ui/components/card"
import { Input } from "@stickearn/ui/components/input"
import { Icon } from "@stickearn/ui/icons/icon"

// Agents: change only the App component below. Use the components in AGENT-RULES.md.
// Sample data only. Never use real customer data.
function App() {
  return (
    <div className="ds-root" style={{ padding: 24, maxWidth: 480 }}>
      <Card>
        <CardHeader>
          <CardTitle>Campaign overview</CardTitle>
          <CardDescription>Sample prototype screen</CardDescription>
        </CardHeader>
        <CardContent>
          <Input placeholder="Campaign name" />
          <div style={{ marginTop: 8 }}><Badge>Active</Badge></div>
        </CardContent>
        <CardFooter>
          <Button><Icon name="check" data-icon="inline-start" />Save changes</Button>
          <Button variant="outline">Cancel</Button>
        </CardFooter>
      </Card>
    </div>
  )
}

createRoot(document.getElementById("root")!).render(<App />)
