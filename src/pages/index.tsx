import { OnlinePlayers } from '@organisms/OnlinePlayers'
import { NewsAndUpdates } from '@organisms/NewsAndUpdates'
import Link from 'next/link'
import { DiscordLink } from '@atoms/DiscordLink'
import { PageHeading } from '@atoms/PageHeading'
import { renderHead } from '@utils/renderUtils'
import { StandardLink } from '@atoms/StandardLink'
import { Button } from '@ui/button'
import { useOnlineCount } from '@hooks/useOnlineCount'

const Homepage = () => {
  const onlineCount = useOnlineCount()

  return (
    <div className='mx-auto mb-5 flex w-full flex-col flex-wrap items-center justify-center gap-10 md:max-w-300'>
      {renderHead('Home')}
      <PageHeading>
        Welcome back <br className='block md:hidden' /> to 2003
      </PageHeading>
      <p className='text-center'>
        Neat F2P is a RuneScape Classic private server that aims to provide you with an RS1 F2P experience, featuring an
        F2P-only world and economy to explore and enjoy. For more information, check out the{' '}
        <StandardLink href='/about'>About page</StandardLink>.
      </p>
      <div>
        <Button size='lg' asChild className='w-full font-semibold md:w-auto'>
          <Link href='/play-now'>⚔️ Play Now</Link>
        </Button>
        <OnlinePlayers count={onlineCount} className='mt-3' />
      </div>
      <img
        src='/img/banners/HomepageBanner.png'
        alt='Relive It All'
        className='mx-auto hidden md:block md:w-[90%] lg:w-300'
      />
      <NewsAndUpdates heading='Latest News & Updates' limit={3} />
      <PageHeading>Join the Community</PageHeading>
      <p className='text-center'>Click the button below to join our Discord server.</p>
      <DiscordLink>
        <img src='/img/discord-512.webp' alt='Join our Discord Server' className='w-37.5' />
      </DiscordLink>
    </div>
  )
}

export default Homepage
