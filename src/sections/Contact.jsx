import { useState } from 'react'
import { ArrowUpRight, Send } from 'lucide-react'
import { profile, socialLabels } from '../data/profile'
import { Magnetic } from '../components/Magnetic'
import { Reveal } from '../components/Reveal'

export function Contact() {
  const [status, setStatus] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const message = String(form.get('message') || '').trim()

    if (!profile.email) {
      setStatus({
        tone: 'notice',
        text: 'Nothing was sent. No email destination or form service is configured yet, so this contact form is frontend-only.',
      })
      return
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'a visitor'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}\nReply to: ${email}`)
    const destination = profile.email.startsWith('mailto:')
      ? profile.email
      : `mailto:${profile.email}`
    window.location.href = `${destination}?subject=${subject}&body=${body}`
    setStatus({
      tone: 'ready',
      text: 'Your email client should open with the message prepared. This site does not send the message itself.',
    })
  }

  return (
    <section id="contact" className="section contact">
      <div className="contact__glow" aria-hidden="true" />
      <span className="contact__ghost" aria-hidden="true">
        HELLO
      </span>
      <div className="container">
        <div className="section-topline">
          <span className="eyebrow">
            <span>08</span> CONTACT / OPEN CHANNEL
          </span>
          <span className="section-topline__note">MEMORABLE ENDING · START HERE</span>
        </div>

        <Reveal>
          <h2 className="contact__title">
            Have an idea?
            <br />
            Let&apos;s <span className="serif">build something.</span>
          </h2>
        </Reveal>

        <div className="contact__layout">
          <Reveal delay={0.08} className="contact__info">
            <p className="contact__lead">
              If you want to talk about a project, an idea, a system that refuses to behave, or
              something worth learning next, the channel is open.
            </p>

            <div className="contact-channels">
              <span className="contact-channels__label">CHANNELS / EDITABLE PLACEHOLDERS</span>
              {socialLabels.map((social) => {
                const value = profile[social.key]
                return (
                  <div className="contact-channel" key={social.key}>
                    <span>{social.label}</span>
                    {value ? (
                      <a
                        href={
                          social.key === 'email'
                            ? value.startsWith('mailto:')
                              ? value
                              : `mailto:${value}`
                            : value.startsWith('http')
                              ? value
                              : `https://${value}`
                        }
                        target={social.key === 'email' ? undefined : '_blank'}
                        rel={social.key === 'email' ? undefined : 'noreferrer'}
                      >
                        {value}
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="contact-channel__placeholder" data-placeholder="true">
                        [ {social.placeholder} ]
                        <em>PLACEHOLDER</em>
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="contact__note">
              <span>PROJECTS</span>
              <span>COLLABORATION</span>
              <span>TECHNICAL QUESTIONS</span>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="contact__form-wrap">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__head">
                <span>MESSAGE / COMPOSE</span>
                <span className="contact-form__mode">FRONTEND ONLY</span>
              </div>

              <div className="contact-form__row">
                <label htmlFor="contact-name">
                  <span>01 / NAME</span>
                  <input id="contact-name" name="name" type="text" autoComplete="name" required />
                </label>
                <label htmlFor="contact-email">
                  <span>02 / EMAIL</span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label htmlFor="contact-message" className="contact-form__message">
                <span>03 / MESSAGE</span>
                <textarea id="contact-message" name="message" rows={4} required />
              </label>

              <div className="contact-form__foot">
                <p id="contact-form-note">
                  No sending integration is active. The form will not claim your message was sent.
                </p>
                <Magnetic strength={0.12}>
                  <button
                    type="submit"
                    className="contact-form__submit"
                    aria-describedby="contact-form-note"
                    data-cursor="COMPOSE"
                  >
                    <span>Prepare message</span>
                    <Send size={15} />
                  </button>
                </Magnetic>
              </div>

              {status && (
                <p className={`contact-form__status is-${status.tone}`} role="status" aria-live="polite">
                  {status.text}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
