import { BodyText } from '@atoms/BodyText'
import { PageHeading } from '@atoms/PageHeading'
import { handleForbiddenRedirect, sendApiRequest } from '@utils/api/apiUtils'
import { renderHead } from '@utils/renderUtils'
import { Spinner } from '@molecules/Spinner'
import { AxiosError } from 'axios'
import { useRouter } from 'next/router'
import { ChangeEvent, FormEvent, useState } from 'react'
import emailjs from '@emailjs/browser'
import { NullUser } from '@models/NullUser'
import { FieldValidationMessage } from '@atoms/FieldValidationMessage'
import { Form } from '@atoms/Form'
import { User } from '@globalTypes/User'
import { sessionOptions } from '@models/session'
import { getIronSession } from 'iron-session'
import { GetServerSideProps } from 'next'
import { sharedStyles } from '../../../consts/styles/shared'
import { Input } from '@ui/input'
import { Button } from '@ui/button'
import { StandardLink } from '@atoms/StandardLink'

type ChangeEmailByIdPageProps = {
  user: User
}

const ChangeEmailByIdPage = ({ user }: ChangeEmailByIdPageProps) => {
  const [isLoading, setIsLoading] = useState(false)
  const [password, setPassword] = useState('')
  const [validationError, setValidationError] = useState('')
  const [buttonDisabled, setButtonDisabled] = useState(false)
  const [emailUpdated, setEmailUpdated] = useState(false)
  const { query } = useRouter()
  const accountId = query?.id
  const newEmail = query?.email

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setButtonDisabled(true)
    setIsLoading(true)

    if (!accountId || !newEmail || typeof newEmail !== 'string' || user.emailAddress === NullUser.emailAddress) {
      return
    }

    // TODO: Test this well
    sendApiRequest('POST', '/api/updateWebsiteUserEmailAddress', {
      newEmail,
      password,
      queryAccountId: accountId,
    })
      .then(() => {
        setEmailUpdated(true)
        setIsLoading(false)

        // Send an email to the old address to let them know it changed
        emailjs
          .send('service_6xpikef', 'template_6rz807l', {
            recipient: user.emailAddress,
            newEmail,
          })
          .catch((error: string) => {
            console.error('An error occurred sending the confirm email to the old address: ', error)
          })
      })
      .catch((error: AxiosError<string>) => {
        handleForbiddenRedirect(error)
        setValidationError(`An unknown error occurred: ${error}`)
      })
  }

  return (
    <>
      {renderHead('Change Email Address')}
      {!emailUpdated ? (
        <>
          {isLoading ? (
            <Spinner />
          ) : (
            <div className={sharedStyles.defaultContainer}>
              <PageHeading>Change Email Address</PageHeading>
              <BodyText>Please enter your password to continue.</BodyText>
              <Form onSubmit={handleSubmit}>
                <Input required id='password' placeholder='Password' type='password' onChange={handlePasswordChange} />
                <FieldValidationMessage>{validationError}</FieldValidationMessage>
                <Button type='submit' disabled={buttonDisabled}>
                  Submit
                </Button>
              </Form>
            </div>
          )}
        </>
      ) : (
        <div className={sharedStyles.defaultContainer}>
          <PageHeading>Update Complete</PageHeading>
          <BodyText bodyTextAlign='center'>
            Your email has been updated. You can go back to your <StandardLink href='/account'>account</StandardLink>{' '}
            page.
          </BodyText>
        </div>
      )}
    </>
  )
}

export default ChangeEmailByIdPage

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  const session = await getIronSession(req, res, sessionOptions)
  const user: User = session?.user || NullUser

  return {
    props: {
      user: JSON.parse(JSON.stringify(user)),
    },
  }
}
