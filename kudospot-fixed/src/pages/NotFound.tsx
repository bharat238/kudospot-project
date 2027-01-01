import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusScreen } from "@/components/StatusScreen";
import { Seo } from "@/components/Seo";

const NotFound = () => (
  <>
    <Seo title="Page not found | KudoSpot" noindex />
    <StatusScreen icon={Compass} title="Page not found">
      <p>The link may be old or mistyped.</p>
      <Button asChild className="mt-6"><Link to="/">Go to the home page</Link></Button>
    </StatusScreen>
  </>
);

export default NotFound;
