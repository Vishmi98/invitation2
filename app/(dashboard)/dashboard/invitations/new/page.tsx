import NewInvitationForm from "@/modules/dashboard/ui/NewInvitationForm";
import { templates } from "@/templates";
import { invitation as template1 } from "@/templates/template_1/content/invitation";
import { invitation as template2 } from "@/templates/template_2/content/invitation";
import { invitation as template3 } from "@/templates/template_3/content/invitation";
import { invitation as template4 } from "@/templates/template_4/content/invitation";
import { invitation as template5 } from "@/templates/template_5/content/invitation";
import { invitation as template6 } from "@/templates/template_6/content/invitation";
import { invitation as template7 } from "@/templates/template_7/content/invitation";
import { invitation as template8 } from "@/templates/template_8/content/invitation";

export default function NewInvitationRoute() {
  const contents = [
    template1,
    template2,
    template3,
    template4,
    template5,
    template6,
    template7,
    template8,
  ];

  return (
    <NewInvitationForm
      templates={templates.map((template, index) => ({
        ...template,
        content: contents[index],
      }))}
    />
  );
}
