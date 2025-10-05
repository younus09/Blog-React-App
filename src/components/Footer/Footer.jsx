import React from "react"
import { Link } from "react-router"
import { Container, Logo, Button } from "../index"

function Footer() {
  const footerItems = [
    { name: "About", slug: "/about" },
    { name: "Contact", slug: "/contact" },
    { name: "Privacy Policy", slug: "/" },
    { name: "Terms", slug: "/" },
  ]

  return (
    <footer className="bg-gray-100 py-4 shadow-inner pt-8 ">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo / Branding */}
          <div className="mb-3 md:mb-0">
            <Link to="/">
              <Logo />
            </Link>
          </div>

          {/* Footer navigation */}
          <ul className="flex flex-wrap gap-3">
            {footerItems.map((item) => (
              <li key={item.name}>
                <Link to={item.slug}>
                  <Button
                    bgColor="bg-transparent"
                    textColor="text-gray-700"
                    className="shadow-none"
                  >
                    {item.name}
                  </Button>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-gray-500 mt-4">
          © {new Date().getFullYear()} MyBlog. All rights reserved.
        </div>
      </Container>
    </footer>
  )
}

export default Footer
