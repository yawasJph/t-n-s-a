"use client";

import { Button } from "../ui/button";
import { toast } from "sonner";


const TestToast = () => {
  return (
      <Button
        variant="outline"
        onClick={() => toast.success("Event has been created")}
      >
        Success
      </Button>
  );
};

export default TestToast;
