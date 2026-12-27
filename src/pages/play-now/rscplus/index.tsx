import { BodyText } from '@atoms/BodyText'
import { PageHeading } from '@atoms/PageHeading'
import { renderHead } from '@utils/renderUtils'
import { BackToLink } from '@molecules/BackToLink'
import { sharedStyles } from '../../../consts/styles/shared'
import { StandardLink } from '@atoms/StandardLink'
import { Callout } from '@atoms/Callout'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@ui/accordion'
import { DiscordInviteLink } from '@consts/discord'

const RscPlusInfoPage = () => {
  return (
    <>
      {renderHead(
        'How to Play with RSC+',
        'Read this if you wish to set up and use the RSC+ client for playing on our server.',
      )}
      <div className={sharedStyles.defaultContainer}>
        <PageHeading>How to Play with RSC+</PageHeading>
        <Callout>
          This guide will assume you are setting up RSC+ on Windows, but the steps will be similar for other operating
          systems.
        </Callout>
        <BodyText>To play Neat F2P using RSC+, follow these instructions.</BodyText>
        <Accordion type='multiple'>
          <AccordionItem value='rscplus-not-installed'>
            <AccordionTrigger className='font-inter text-md font-bold'>
              If you do not have RSC+ installed yet
            </AccordionTrigger>
            <AccordionContent>
              <ol className='mt-2 flex flex-col gap-2 text-left text-base'>
                <li>
                  1. Download the RSC+ client from{' '}
                  <StandardLink href='https://rsc.plus' target='_blank'>
                    https://rsc.plus
                  </StandardLink>
                  .
                </li>
                <li>
                  2. Download the Neat F2P world file:{' '}
                  <StandardLink href='/downloads/01_Neat F2P.ini' target='_blank' download>
                    01_Neat F2P.ini
                  </StandardLink>
                  . Your browser may block the download. If so, click on the download and select the option to download
                  anyway. This is an RSC+ configuration file that is completely safe to download.
                </li>
                <li>3. Extract the downloaded RSC+ ZIP file to your computer.</li>
                <li>
                  4. Open <code>rscplus.exe</code>. Answer the prompts about using portable mode and the automatic
                  update feature (recommended to enable both).
                </li>
                <li>
                  5. Once the client has launched, press <code>CTRL</code> + <code>O</code> to open RSC+ settings.
                </li>
                <li>
                  6. Click the <strong>World List</strong> tab.
                </li>
                <li>
                  7. Drag & drop the <code>01_Neat F2P.ini</code> file over the World List tab to import the Neat F2P
                  world into RSC+.
                </li>
                <li>
                  8. Click <strong>Apply</strong> then <strong>OK</strong> to apply changes and close RSC+
                  settings.{' '}
                </li>
                <li>
                  9. <strong>You are ready to play!</strong> Select the Neat F2P world from the world selector at the
                  bottom of the RSC+ client and log in.
                </li>
              </ol>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='rscplus-installed'>
            <AccordionTrigger className='font-inter text-md font-bold'>
              If you already have RSC+ installed
            </AccordionTrigger>
            <AccordionContent>
              {' '}
              <ol className='mt-2 flex flex-col gap-2 text-left text-base'>
                <li>
                  1. Download the Neat F2P world file:{' '}
                  <StandardLink href='/downloads/01_Neat F2P.ini' target='_blank' download>
                    01_Neat F2P.ini
                  </StandardLink>
                  . Your browser may block the download. If so, click on the download and select the option to download
                  anyway. This is an RSC+ configuration file that is completely safe to download.
                </li>
                <li>
                  2. Open <code>rscplus.exe</code>, wait for the client to launch.
                </li>
                <li>
                  3. Once the client has launched, press <code>CTRL</code> + <code>O</code> to open RSC+ settings.
                </li>
                <li>
                  4. Click the <strong>World List</strong> tab.
                </li>
                <li>
                  5. Drag & drop the <code>01_Neat F2P.ini</code> file over the World List tab to import the Neat F2P
                  world into RSC+.
                </li>
                <li>
                  6. Click <strong>Apply</strong> then <strong>OK</strong> to apply changes and close RSC+
                  settings.{' '}
                </li>
                <li>
                  7. <strong>You are ready to play!</strong> Select the Neat F2P world from the world selector at the
                  bottom of the RSC+ client and log in.
                </li>
              </ol>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <BodyText>
          If you are having trouble with the above steps, DM <code>@BeastFable</code> on Discord, or post your issue in
          our{' '}
          <StandardLink href={DiscordInviteLink} target='_blank'>
            Discord server
          </StandardLink>
          .
        </BodyText>
        <BackToLink href='/play-now' className='mt-0'>
          ← Back
        </BackToLink>
      </div>
    </>
  )
}

export default RscPlusInfoPage
