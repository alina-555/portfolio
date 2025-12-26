
import React, { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'

// Validation schema
const ContactSchema = Yup.object().shape({
  name: Yup.string().required('First name is required'),
  surname: Yup.string().required('Last name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string()
    .matches(/^\+?\d{10,15}$/, 'Invalid phone number')
    .required('Phone number is required'),
  message: Yup.string().required('Message is required'),
})

const ContactForm = () => {
  const [successMessage, setSuccessMessage] = useState('')
  const handleSendMessage = async (values: any, { resetForm }: any) => {
    console.log('Form data:', values)
    // Here you can send the form data to your backend
    
    const response = await axios.post('https://portfolio-back-six-sigma.vercel.app/send-email', values)

    console.log(response);
    
    setSuccessMessage(response.data.message)
    resetForm()
    setTimeout(()=> setSuccessMessage(''),5000)
  }

  return (
    <div className='bg-[#140c1c] rounded-lg p-4 sm:p-10'>
      <h2 className='text-bg text-2xl md:text-3xl lg:text-[2.5rem] font-bold'>
        Let's work together!
      </h2>
      

      <Formik
        initialValues={{
          name: '',
          surname: '',
          email: '',
          phone: '',
          message: '',
        }}
        validationSchema={ContactSchema}
        onSubmit={handleSendMessage}
      >
        {({ errors, touched }) => (
          <Form className='mt-8 block w-full overflow-hidden'>
            <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
              <div className='flex-1 w-full'>
                <Field
                  name='name'
                  type='text'
                  placeholder='First name'
                  className='flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200/15 outline-none w-full'
                />
                <ErrorMessage
                  name='name'
                  component='div'
                  className='text-red-500 text-sm mt-1'
                />
              </div>
              <div className='flex-1 w-full'>
                <Field
                  name='surname'
                  type='text'
                  placeholder='Last name'
                  className='flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200/15 outline-none w-full'
                />
                <ErrorMessage
                  name='surname'
                  component='div'
                  className='text-red-500 text-sm mt-1'
                />
              </div>
            </div>

            <div className='flex mt-5 flex-col md:flex-row items-center justify-between gap-4'>
              <div className='flex-1 w-full'>
                <Field
                  name='email'
                  type='email'
                  placeholder='Email address'
                  className='flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200/15 outline-none w-full'
                />
                <ErrorMessage
                  name='email'
                  component='div'
                  className='text-red-500 text-sm mt-1'
                />
              </div>
              <div className='flex-1 w-full'>
                <Field
                  name='phone'
                  type='text'
                  placeholder='Phone Number'
                  className='flex-1 bg-black text-white placeholder:text-gray-600 px-6 py-3 rounded-md border-[1.5px] border-gray-200/15 outline-none w-full'
                />
                <ErrorMessage
                  name='phone'
                  component='div'
                  className='text-red-500 text-sm mt-1'
                />
              </div>
            </div>

            <div className='mt-5'>
              <Field
                as='textarea'
                name='message'
                rows={7}
                placeholder='Message'
                className='w-full bg-black text-white placeholder:text-gray-600 px-4 py-3.5 rounded-md border-[1.5px] border-gray-200/15 outline-none'
              />
              <ErrorMessage
                name='message'
                component='div'
                className='text-red-500 text-sm mt-1'
              />
            </div>

            {successMessage && (
              <div className='mb-4 text-green-400 text-sm font-medium'>
              {successMessage}
            </div>
            )}

            <div className='mt-4'>
              <button
                type='submit'
                className='px-8 py-3.5 bg-[#7947df] text-white hover:bg-[#5c2fb7] transition-all duration-200 rounded-full cursor-pointer'
              >
                Send Message
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  )
}

export default ContactForm