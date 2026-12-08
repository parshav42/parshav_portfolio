import emailjs from '@emailjs/browser'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const sendEmail = async (templateParams) => {
  if (!serviceId || !templateId || !publicKey) return false
  await emailjs.send(serviceId, templateId, templateParams, { publicKey })
  return true
}

export const handleDownloadResume = () => {
  const link = document.createElement('a')
  link.href = '/Parshav_Khoche_Resume_.pdf'
  link.download = 'Parshav_Khoche_Resume.pdf'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

export const sendProjectContact = async ({ name, email, message, projectName }) => {
  return sendEmail({
    to_email: 'parshavkhoche16@gmail.com',
    subject: `Contact from ${projectName}`,
    message,
    name,
    email,
    project_name: projectName,
  })
}
