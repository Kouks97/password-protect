{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww38200\viewh19980\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 export async function handler(event, context) \{\
  const \{ password \} = JSON.parse(event.body);\
\
  // \uc0\u55357 \u56391  Change this to your secret password\
  const ALLOWED_PASSWORD = "letmein2025";\
\
  if (password === ALLOWED_PASSWORD) \{\
    return \{\
      statusCode: 200,\
      body: JSON.stringify(\{ success: true \}),\
    \};\
  \} else \{\
    return \{\
      statusCode: 401,\
      body: JSON.stringify(\{ success: false \}),\
    \};\
  \}\
\}\
}