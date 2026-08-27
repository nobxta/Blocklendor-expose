import { Accounts } from '@/components/sections/Accounts'
import { Nav, WarningBar } from '@/components/sections/Chrome'
import { RedFlags } from '@/components/sections/Claims'
import { FinalWarning, Footer, Sources } from '@/components/sections/Closing'
import { EvidenceFile } from '@/components/sections/EvidenceFile'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { Method } from '@/components/sections/Method'
import { Protect } from '@/components/sections/Protect'
import { TheirSite } from '@/components/sections/TheirSite'
import { Verdicts } from '@/components/sections/Verdicts'
import { Victims } from '@/components/sections/Victims'
import { SafeLinkProvider } from '@/components/ui/SafeLink'

export default function Page() {
  return (
    <SafeLinkProvider>
      <WarningBar />
      <Nav />

      <main>
        {/* The verdict, the warning, and their live site */}
        <Hero />
        {/* What they are showing people right now, and what it is worth */}
        <TheirSite />
        {/* Why we call it a scam — independent security verdicts */}
        <Verdicts />
        {/* How the money actually moves */}
        <Method />
        {/* The impersonation accounts that drove the traffic */}
        <Accounts />
        {/* First-hand reports */}
        <Victims />
        {/* The pattern, at a glance */}
        <RedFlags />
        {/* Every record, with its source */}
        <EvidenceFile />
        {/* The questions people actually search before they deposit */}
        <Faq />
        {/* Before you deposit / if you already did */}
        <Protect />
        {/* Close */}
        <FinalWarning />
        <Sources />
      </main>

      <Footer />
    </SafeLinkProvider>
  )
}
