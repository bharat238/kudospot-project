import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { StatusScreen } from "@/components/StatusScreen";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const Decline = () => {
  const { token } = useParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    const doDecline = async () => {
      if (!token) return;
      try {
        const { error } = await supabase.functions.invoke("handle-approval", {
          body: { token, action: "decline" },
        });
        if (error) throw error;
        setStatus("success");
      } catch (err) {
        console.error(err);
        setStatus("error");
      }
    };
    doDecline();
  }, [token]);

  if (status === "loading") return <StatusScreen icon={Loader2} busy title="Sending your response" />;
  if (status === "error") {
    return (
      <StatusScreen icon={XCircle} tone="error" title="That did not go through">
        <p>Please try again later or contact the business directly.</p>
      </StatusScreen>
    );
  }
  return (
    <StatusScreen icon={CheckCircle2} title="Declined">
      <p>This testimonial will not be used. Thank you for letting us know.</p>
    </StatusScreen>
  );
};

export default Decline;
