import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { StatusScreen } from "@/components/StatusScreen";

type State = "loading" | "success" | "already" | "error";

const Approve = () => {
  const { token } = useParams();
  const [state, setState] = useState<State>("loading");
  const [name, setName] = useState("");
  const sent = useRef(false);

  useEffect(() => {
    if (!token || sent.current) return;
    sent.current = true;
    supabase.functions
      .invoke("approve-testimonial", { body: { token } })
      .then(({ data, error }) => {
        if (error || !data?.success) { setState("error"); return; }
        setName(data.customer_name ?? "");
        setState(data.already_approved ? "already" : "success");
      })
      .catch(() => setState("error"));
  }, [token]);

  if (state === "loading") return <StatusScreen icon={Loader2} busy title="Recording your approval" />;
  if (state === "error") {
    return (
      <StatusScreen icon={XCircle} tone="error" title="This link did not work">
        <p>It may be invalid or expired. Please ask the business for a new one.</p>
      </StatusScreen>
    );
  }
  return (
    <StatusScreen icon={CheckCircle2} title={state === "already" ? "Already approved" : `Thank you${name ? `, ${name}` : ""}`}>
      <p>{state === "already" ? "You approved this testimonial earlier. Nothing else to do." : "Your testimonial is approved and can now be published."}</p>
    </StatusScreen>
  );
};

export default Approve;
