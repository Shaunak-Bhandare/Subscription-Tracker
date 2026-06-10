export const emailLayout = ({
  title,
  heading,
  message,
  buttonText,
  buttonLink,
  footerText = "If you didn't request this email, you can safely ignore it.",
}) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
  </head>

  <body style="
      margin:0;
      padding:0;
      background-color:#f4f4f4;
      font-family:Arial, Helvetica, sans-serif;
  ">

      <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
              <td align="center">

                  <table
                      width="600"
                      cellpadding="0"
                      cellspacing="0"
                      style="
                          background:#ffffff;
                          margin:40px auto;
                          border-radius:12px;
                          overflow:hidden;
                          box-shadow:0 4px 15px rgba(0,0,0,0.08);
                      "
                  >

                      <!-- Header -->
                      <tr>
                          <td
                              align="center"
                              style="
                                  background:#2563eb;
                                  padding:30px;
                                  color:white;
                              "
                          >
                              <h1 style="margin:0;">
                                  ${heading}
                              </h1>
                          </td>
                      </tr>

                      <!-- Body -->
                      <tr>
                          <td style="
                              padding:40px;
                              color:#333;
                          ">

                              <p style="
                                  font-size:16px;
                                  line-height:1.7;
                                  margin-top:0;
                              ">
                                  ${message}
                              </p>

                              ${
                                buttonText && buttonLink
                                  ? `
                              <div style="
                                  text-align:center;
                                  margin:35px 0;
                              ">
                                  <a
                                      href="${buttonLink}"
                                      style="
                                          background:#2563eb;
                                          color:white;
                                          text-decoration:none;
                                          padding:14px 28px;
                                          border-radius:6px;
                                          font-weight:bold;
                                          display:inline-block;
                                      "
                                  >
                                      ${buttonText}
                                  </a>
                              </div>
                              `
                                  : ""
                              }

                              <p style="
                                  color:#666;
                                  font-size:14px;
                              ">
                                  ${footerText}
                              </p>

                          </td>
                      </tr>

                      <!-- Footer -->
                      <tr>
                          <td
                              align="center"
                              style="
                                  background:#f8fafc;
                                  padding:20px;
                                  color:#888;
                                  font-size:12px;
                              "
                          >
                              © ${new Date().getFullYear()} Your Company.
                              All rights reserved.
                          </td>
                      </tr>

                  </table>

              </td>
          </tr>
      </table>

  </body>
  </html>
  `;
};
