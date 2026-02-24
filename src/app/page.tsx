"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Church, Clock, Heart, Users, Mail, Phone, MapPin, Calendar, Cross, BookOpen, ChevronDown, X } from "lucide-react"
import ContactForm from "@/components/ContactForm"
import Navigation from "@/components/Navigation"
import AnimatedSection from "@/components/AnimatedSection"
import { motion, AnimatePresence } from "framer-motion"

export default function Home() {
  const [showImpressum, setShowImpressum] = useState(false)
  const [activeTab, setActiveTab] = useState<'vision' | 'mission' | 'beliefs'>('vision')

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/30">
      <Navigation />

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1438032005730-c779502df39b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")' }}
        >
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4 pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <Church className="w-20 h-20 mx-auto mb-8 text-accent drop-shadow-lg" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-playfair text-white drop-shadow-md tracking-tight"
          >
            Divine Trinity Church
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl md:text-3xl mb-12 text-white/90 font-light tracking-wide"
          >
            Welcome to our spiritual family in Wetzikon
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 rounded-none font-semibold uppercase tracking-wider transition-all">
              Join Our Service
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/50 text-white bg-transparent hover:bg-white hover:text-primary text-lg px-8 py-6 rounded-none font-semibold uppercase tracking-wider backdrop-blur-sm transition-all"
              onClick={() => scrollToSection('vision')}
            >
              Learn More
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer animate-bounce text-white/70"
          onClick={() => scrollToSection('vision')}
        >
          <ChevronDown className="w-10 h-10" />
        </motion.div>
      </section>

      {/* Vision, Mission, Beliefs Section */}
      <AnimatedSection id="vision" className="py-24 px-4 bg-background relative overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair tracking-tight">Our Foundation</h2>
            <div className="w-16 h-1 bg-accent mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Rooted in the gospel of Jesus Christ, we are dedicated to spiritual growth and loving our community.
            </p>
          </div>

          {/* Interactive Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { id: 'vision', label: 'Our Vision', icon: Cross },
              { id: 'mission', label: 'Our Mission', icon: BookOpen },
              { id: 'beliefs', label: 'Beliefs & Values', icon: Heart }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'vision' | 'mission' | 'beliefs')}
                className={`flex items-center gap-2 px-6 py-3 text-lg font-medium transition-all border-b-2 ${activeTab === tab.id
                  ? 'border-accent text-primary bg-primary/5'
                  : 'border-transparent text-muted-foreground hover:text-primary hover:bg-primary/5'
                  }`}
              >
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-accent' : 'opacity-70'}`} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-card shadow-xl rounded-2xl border border-border/50 p-8 md:p-12 min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === 'vision' && (
                <motion.div
                  key="vision"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center h-full text-center space-y-6"
                >
                  <Cross className="w-16 h-16 text-accent mb-4" />
                  <h3 className="text-3xl font-playfair font-bold text-primary">Our Vision</h3>
                  <p className="text-2xl text-foreground font-light leading-relaxed max-w-3xl italic">
                    &quot;Living the gospel of our Lord Jesus Christ. Caring for those in Need.&quot;
                  </p>
                </motion.div>
              )}

              {activeTab === 'mission' && (
                <motion.div
                  key="mission"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <div className="text-center mb-8">
                    <h3 className="text-3xl font-playfair font-bold text-primary">Our Mission</h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-primary/5 p-8 rounded-xl border-l-4 border-accent">
                      <p className="text-lg text-foreground leading-relaxed mb-4">
                        <strong className="text-primary font-semibold">Romans 5:17</strong> highlights that those who receive the abundance of God&apos;s grace and the gift of righteousness through Jesus Christ will reign in life. This means that through faith in Jesus, believers are reconciled to God, freed from the dominion of sin and death.
                      </p>
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        Our mission is to emphasize the contrast between the consequences of Adam&apos;s sin and the benefits of the sacrifice of Christ, which is grace and righteousness, freely given by God, to overcome the effects of sin and death. And to reign in life which is victory over sin, death, and the power of the enemy, enjoying the blessings and the benefits of the Kingdom of God.
                      </p>
                    </div>
                  </div>
                  <div className="bg-accent/10 p-6 rounded-xl text-center">
                    <p className="text-xl text-primary font-medium">
                      This is the foundation of our mission and we will let all men in our sphere of contact know about this gift that Christ has given to us freely.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'beliefs' && (
                <motion.div
                  key="beliefs"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <div className="text-center mb-8">
                    <h3 className="text-3xl font-playfair font-bold text-primary">Our Beliefs & Values</h3>
                  </div>

                  <div className="space-y-6 text-lg text-muted-foreground">
                    <p className="leading-relaxed">
                      Our ministry through the help of the Holy Spirit, aims to help mankind to receive the call to sonship according to <strong className="text-primary font-semibold">Galatians 4:5</strong>, that emphasizes Christ&apos;s incarnation and subsequent sacrifice which is of the purpose of freeing believers from the bondage of the law and enabling them to become God&apos;s children through adoption.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mt-8">
                      <div className="bg-background p-6 rounded-xl shadow-sm border border-border/50">
                        <h4 className="font-playfair text-xl font-bold text-primary mb-3">Power & Authority</h4>
                        <p className="text-base">
                          <strong className="text-accent font-semibold">Ephesians 1:19</strong> emphasizes the immense power available to believers. Like Jesus in Mark 11, the moment we believe and speak forth, it&apos;s already done. When asking for healing or any need, we speak to it directly using the authority given by God.
                        </p>
                      </div>
                      <div className="bg-background p-6 rounded-xl shadow-sm border border-border/50">
                        <h4 className="font-playfair text-xl font-bold text-primary mb-3">Faith in Action</h4>
                        <p className="text-base">
                          In <strong className="text-accent font-semibold">Acts 3:6</strong> Peter took his authority and spoke to the problem. The power came from God but Peter gave the command. In our spirit is the resurrection power of our Lord Jesus Christ.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-right mt-8 pt-4 border-t border-border/50">
                    <p className="text-xl font-playfair font-bold text-primary italic">
                      — Pastor Enifome
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </AnimatedSection>

      {/* About Section */}
      <AnimatedSection id="about" className="py-24 px-4 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: `40px 40px`
        }}></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-playfair tracking-tight text-white">About Our Church</h2>
            <div className="w-16 h-1 bg-accent mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Divine Trinity Church has been serving the Wetzikon community with love, faith, and dedication.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Love & Compassion", desc: "We believe in showing God's love through our actions and service to others in our community." },
              { icon: Users, title: "Community", desc: "Our church family welcomes everyone with open arms, creating lasting bonds and friendships." },
              { icon: Church, title: "Worship", desc: "Experience meaningful worship through music, prayer, and biblical teaching every Sunday." }
            ].map((item, index) => (
              <Card key={index} className="bg-white/5 border-white/10 text-center hover:bg-white/10 transition-colors backdrop-blur-sm">
                <CardHeader>
                  <item.icon className="w-12 h-12 mx-auto text-accent mb-4" />
                  <CardTitle className="text-white font-playfair text-2xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-white/70 text-base">
                    {item.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Services Section */}
      <AnimatedSection id="services" className="py-24 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair tracking-tight">Service Times</h2>
            <div className="w-16 h-1 bg-accent mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground">Join us for worship and fellowship</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-2xl transition-all border-border/50 overflow-hidden group">
              <div className="h-2 bg-accent w-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              <CardHeader className="pt-8">
                <Clock className="w-10 h-10 text-primary mb-4" />
                <CardTitle className="text-2xl font-playfair">Sunday Service</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl font-bold text-accent mb-4 pl-4 border-l-4 border-accent">11:30 AM - 1:00 PM</p>
                <CardDescription className="text-lg text-muted-foreground">
                  Our main worship service featuring contemporary music, inspiring messages, and communion.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-all border-border/50 overflow-hidden group">
              <div className="h-2 bg-accent w-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              <CardHeader className="pt-8">
                <Calendar className="w-10 h-10 text-primary mb-4" />
                <CardTitle className="text-2xl font-playfair">Thursday Bible Study</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl font-bold text-accent mb-4 pl-4 border-l-4 border-accent">5:00 PM - 6:00 PM</p>
                <CardDescription className="text-lg text-muted-foreground">
                  Deep dive into God&apos;s word with interactive discussions and prayer time.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </AnimatedSection>

      {/* Contact Section */}
      <AnimatedSection id="contact" className="py-24 px-4 bg-secondary/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair tracking-tight">Get In Touch</h2>
            <div className="w-16 h-1 bg-accent mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground">We&apos;d love to hear from you and answer any questions</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="bg-white p-4 rounded-full shadow-sm text-accent">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-xl mb-2 text-primary">Address</h3>
                  <p className="text-muted-foreground text-lg">Guyer-Zeller-Strasse 2<br />8620 Wetzikon, Switzerland</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-white p-4 rounded-full shadow-sm text-accent">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-xl mb-2 text-primary">Email</h3>
                  <p className="text-muted-foreground text-lg">divinetrinity.wetzikon@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-white p-4 rounded-full shadow-sm text-accent">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-xl mb-2 text-primary">Phone</h3>
                  <p className="text-muted-foreground text-lg">+41 78 335 66 81</p>
                </div>
              </div>

              {/* Google Maps */}
              <div className="pt-6">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-border/50">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2704.971740042698!2d8.791580411853788!3d47.314890607955874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479abbc9b7d8720d%3A0x9f268bd2b92339e9!2sGuyer-Zeller-Strasse%202%2C%208620%20Wetzikon!5e0!3m2!1sde!2sch!4v1749722315115!5m2!1sde!2sch"
                    width="100%"
                    height="320"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-3xl p-2 shadow-xl border border-border/30">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Impressum Modal */}
      <AnimatePresence>
        {showImpressum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-primary/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-background rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-border"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
                  <h2 className="text-3xl font-playfair font-bold text-primary">Impressum</h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowImpressum(false)}
                    className="text-muted-foreground hover:text-primary rounded-full"
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>

                <div className="space-y-8 text-foreground">
                  <div>
                    <h3 className="font-playfair font-bold text-xl mb-3 text-primary">Legal Information</h3>
                    <p className="text-muted-foreground">
                      According to European legal requirements, the following information is provided:
                    </p>
                  </div>

                  <div className="bg-secondary/20 p-6 rounded-xl border border-border/50">
                    <h4 className="font-playfair font-bold text-lg mb-4 text-primary">Contact Information</h4>
                    <div className="space-y-3 text-muted-foreground">
                      <p><strong className="text-foreground">Name:</strong> Craig Hügli</p>
                      <p><strong className="text-foreground">Street:</strong> Zürcherstrasse 115</p>
                      <p><strong className="text-foreground">City:</strong> Wetzikon</p>
                      <p><strong className="text-foreground">Email:</strong> craighüglie@gmail.com</p>
                    </div>
                  </div>

                  <div className="bg-primary/5 p-6 rounded-xl border-l-4 border-accent">
                    <h4 className="font-playfair font-bold text-lg mb-4 text-primary">Church Information</h4>
                    <div className="space-y-3 text-muted-foreground">
                      <p><strong className="text-foreground">Organization:</strong> Divine Trinity Church</p>
                      <p><strong className="text-foreground">Location:</strong> Wetzikon, Switzerland</p>
                      <p><strong className="text-foreground">Church Email:</strong> divinetrinity.wetzikon@gmail.com</p>
                      <p><strong className="text-foreground">Phone:</strong> +41 78 335 66 81</p>
                    </div>
                  </div>

                  <div className="text-sm text-muted-foreground bg-muted/30 p-6 rounded-xl">
                    <h4 className="font-playfair font-bold text-lg mb-3 text-primary">Disclaimer</h4>
                    <p className="leading-relaxed">
                      The content of this website has been created with the utmost care. However, we cannot guarantee the accuracy, completeness, or timeliness of the content. As a service provider, we are responsible for our own content on these pages according to general law. However, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-primary text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Church className="w-12 h-12 mx-auto mb-6 text-accent" />
          <h3 className="text-3xl font-playfair font-bold mb-4">Divine Trinity Church</h3>
          <p className="text-white/70 mb-8 max-w-sm mx-auto text-lg">Guyer-Zeller-Strasse 2, Wetzikon, Switzerland</p>
          <div className="flex justify-center items-center gap-6 mb-10 pb-10 border-b border-white/10">
            <button
              onClick={() => setShowImpressum(true)}
              className="text-white/60 hover:text-accent text-sm uppercase tracking-wider transition-colors"
            >
              Impressum
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-white/60 hover:text-accent text-sm uppercase tracking-wider transition-colors"
            >
              Contact Directory
            </button>
          </div>
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Divine Trinity Church. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}