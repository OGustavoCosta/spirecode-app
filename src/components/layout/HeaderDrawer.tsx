'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { FocusTrap } from "focus-trap-react"

import { X, Menu } from "lucide-react"

import * as motion from "motion/react-client"
import { fadeDownItem } from "@/lib/animation"

function HeaderDrawer({ fixed }: {fixed: boolean}){
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const hasHistoryEntry = useRef(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Botão "voltar" do navegador fecha o drawer
  useEffect(() => {
    function handlePopState() {
      hasHistoryEntry.current = false
      setIsOpen(false)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // Mudou de rota: fecha o drawer sem mexer no histórico
  useEffect(() => {
    hasHistoryEntry.current = false
    setIsOpen(false)
  }, [pathname])

  function open() {
    if (!hasHistoryEntry.current) {
      // Preserva o state do Next (__NA etc.), senão ele recarrega a página no popstate
      window.history.pushState({ ...window.history.state, drawer: true }, '')
      hasHistoryEntry.current = true
    }
    setIsOpen(true)
  }

  // Fecha desfazendo a entrada criada no open(); o popstate cuida do resto
  function close() {
    if (hasHistoryEntry.current) {
      window.history.back()
    } else {
      setIsOpen(false)
    }
  }

  // Fecha sem voltar no histórico (links âncora, que navegam por conta própria)
  function closeKeepingHistory() {
    hasHistoryEntry.current = false
    setIsOpen(false)
  }

  return(
    <>
      {/* BOTÃO SANDUÍCHE */}
      <motion.button
        className={`headerDrawer__button md:hidden cursor-pointer ${fixed ? 'bg-ds-off-white p-2 rounded-lg fixed top-[40px] right-[32px]' : ''}`}
        onClick={open}
        aria-label="Abrir menu de navegação"
        aria-expanded={isOpen}
        aria-controls="header-drawer"
        variants={fadeDownItem}
        initial="hidden"
        animate="visible"
      >
        <Menu className='headerDrawer__icon' size={24} strokeWidth={2} aria-hidden="true"/>
      </motion.button>

      {/* OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/50 z-10 ${ isOpen ? 'block' : 'hidden'}`}
        aria-hidden="true"
        onClick={close}
      />

      {/* DRAWER */}
      <FocusTrap active={isOpen} focusTrapOptions={{ onDeactivate: close, initialFocus: '#drawer-close', allowOutsideClick: true }}>
        <div
          id="header-drawer"
          className={`fixed top-0 left-0 w-full h-full max-w-70 bg-white z-20 p-5 flex flex-col gap-6 transition-transform bg-ds-yellow-5 text-ds-blue-130 ${ isOpen ? 'translate-x-0' : '-translate-x-full'}`}
          role="dialog"
          aria-modal={true}
          aria-label="Menu de navegação"
          inert={!isOpen}
        >
          <div className="headerDrawer__wrapper">
            <button
              id="drawer-close"
              className="headerDrawer__button cursor-pointer"
              onClick={close}
              aria-label="Fechar menu"
            >
              <X className='headerDrawer__icon' size={24} strokeWidth={2} aria-hidden="true"/>
            </button>
          </div>

          <nav className="headerDrawer__navigation">
            <ul className="headerDrawer__list grid gap-1">
              <li className="headerDrawer__item"><Link href="/" className="headerDrawer__link py-1 link-underline" onClick={closeKeepingHistory}>Início</Link></li>
              <li className="headerDrawer__item"><Link href="/cases" className="headerDrawer__link py-1 link-underline" onClick={closeKeepingHistory}>Cases</Link></li>
              <li className="headerDrawer__item"><Link href="/servicos" className="headerDrawer__link py-1 link-underline" onClick={closeKeepingHistory}>Serviços</Link></li>
              <li className="headerDrawer__item"><Link href="/blog" className="headerDrawer__link py-1 link-underline" onClick={closeKeepingHistory}>Blog</Link></li>
              <li className="headerDrawer__item"><a href="#contato" className="headerDrawer__link py-1 link-underline" onClick={closeKeepingHistory}>Contato</a></li>
            </ul>
          </nav>
        </div>
      </FocusTrap>
    </>
  )
}

export default HeaderDrawer