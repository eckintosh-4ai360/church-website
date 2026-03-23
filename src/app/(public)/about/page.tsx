"use client";

import {
  Church,
  Heart,
  BookOpen,
  Users,
  History,
  Target,
  Compass,
  Mail,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const leadershipTeam = [
  {
    name: "Pastor John Smith",
    title: "Senior Pastor",
    bio: "Pastor John has served faithfully for over 20 years, leading our congregation with wisdom, compassion, and a deep love for God's Word.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    email: "pastor.john@churchofchrist.org",
  },
  {
    name: "Elder David Johnson",
    title: "Teaching Elder",
    bio: "Elder David brings 15 years of ministry experience and a passion for equipping believers to grow in their faith.",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    email: "david.johnson@churchofchrist.org",
  },
  {
    name: "Sarah Williams",
    title: "Worship Director",
    bio: "Sarah leads our worship ministry with creativity and excellence, helping our congregation encounter God through music.",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    email: "sarah.williams@churchofchrist.org",
  },
  {
    name: "Michael Chen",
    title: "Youth Pastor",
    bio: "Pastor Michael is passionate about reaching the next generation and helping young people discover their identity in Christ.",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    email: "michael.chen@churchofchrist.org",
  },
];

const beliefs = [
  {
    title: "The Bible",
    description:
      "We believe the Bible is the inspired, infallible Word of God, the complete revelation of His will for salvation, and the ultimate authority for Christian faith and practice.",
  },
  {
    title: "God",
    description:
      "We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit, equal in power and glory.",
  },
  {
    title: "Jesus Christ",
    description:
      "We believe in the deity of Jesus Christ, His virgin birth, sinless life, atoning death, bodily resurrection, and His coming return.",
  },
  {
    title: "Salvation",
    description:
      "We believe salvation is by grace alone, through faith alone, in Christ alone. It includes hearing the Gospel, believing, repenting, confessing Christ, and being baptized.",
  },
  {
    title: "The Church",
    description:
      "We believe the church is the body of Christ, composed of all believers, called to worship God, make disciples, and serve the world in love.",
  },
  {
    title: "Worship",
    description:
      "We believe worship should follow the New Testament pattern: singing, praying, preaching, giving, and observing the Lord's Supper each first day of the week.",
  },
];

export default function AboutPage() {
  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-church-gradient overflow-hidden">
        <div className="absolute inset-0 bg-cross-pattern opacity-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="gold" size="md" className="mb-4">
            Our Story
          </Badge>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            About Our Church
          </h1>
          <p className="text-lg text-cream-200 max-w-2xl mx-auto">
            A loving community of believers committed to following Christ,
            serving others, and spreading the Gospel.
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center">
                  <History className="w-6 h-6 text-gold-600" />
                </div>
                <h2 className="text-3xl font-serif font-semibold text-navy-700">
                  Our History
                </h2>
              </div>
              <p className="text-navy-500 leading-relaxed mb-6">
                Church of Christ was established in 1972 by a small group of
                believers who shared a common vision: to restore New Testament
                Christianity in our community. What began as a handful of
                families meeting in a living room has grown into a vibrant
                congregation of over 500 members.
              </p>
              <p className="text-navy-500 leading-relaxed mb-6">
                Throughout our history, we have remained committed to our
                founding principles: the authority of Scripture, the centrality
                of Christ, and the importance of authentic community. We have
                weathered challenges, celebrated victories, and witnessed
                countless lives transformed by the Gospel.
              </p>
              <p className="text-navy-500 leading-relaxed">
                Today, we continue to pursue our mission with the same passion
                and dedication that characterized our founders. We invite you to
                become part of our ongoing story as we seek to honor God and
                make disciples in our generation.
              </p>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="h-64 rounded-2xl bg-cover bg-center shadow-card"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=400')",
                  }}
                />
                <div
                  className="h-64 rounded-2xl bg-cover bg-center shadow-card mt-8"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?w=400')",
                  }}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-burgundy-600 text-white rounded-2xl p-6 shadow-xl">
                <p className="text-4xl font-serif font-bold">1972</p>
                <p className="text-cream-200 text-sm">Founded</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card variant="elevated" className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-burgundy-100 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-burgundy-600" />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-navy-700">
                  Our Mission
                </h3>
              </div>
              <p className="text-navy-500 leading-relaxed text-lg">
                To glorify God by making disciples of Jesus Christ who worship
                passionately, grow spiritually, serve selflessly, and share the
                Gospel faithfully.
              </p>
            </Card>
            <Card variant="elevated" className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center">
                  <Compass className="w-6 h-6 text-gold-600" />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-navy-700">
                  Our Vision
                </h3>
              </div>
              <p className="text-navy-500 leading-relaxed text-lg">
                To be a Christ-centered community that transforms lives,
                strengthens families, and impacts our world for the glory of
                God.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="gold" size="md" className="mb-4">
              Our Faith
            </Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-navy-700 mb-4">
              What We Believe
            </h2>
            <p className="text-navy-400 max-w-2xl mx-auto">
              Our beliefs are rooted in Scripture and centered on the Gospel of
              Jesus Christ.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {beliefs.map((belief, index) => (
              <Card
                key={belief.title}
                variant="bordered"
                className="p-6 hover:border-gold-400 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-10 h-10 bg-gold-100 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-5 h-5 text-gold-600" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-700 mb-2">
                  {belief.title}
                </h3>
                <p className="text-navy-400 text-sm leading-relaxed">
                  {belief.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="leadership" className="py-20 bg-navy-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="gold" size="md" className="mb-4">
              Our Team
            </Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-white mb-4">
              Church Leadership
            </h2>
            <p className="text-cream-300 max-w-2xl mx-auto">
              Meet the dedicated servants who lead and shepherd our congregation
              with love and wisdom.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadershipTeam.map((leader, index) => (
              <Card
                key={leader.name}
                variant="glass"
                padding="none"
                className="overflow-hidden group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${leader.imageUrl})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />
                </div>
                <CardContent className="p-6 bg-white">
                  <h3 className="font-serif text-lg font-semibold text-navy-700">
                    {leader.name}
                  </h3>
                  <p className="text-gold-600 text-sm font-medium mb-3">
                    {leader.title}
                  </p>
                  <p className="text-navy-400 text-sm mb-4 line-clamp-3">
                    {leader.bio}
                  </p>
                  <a
                    href={`mailto:${leader.email}`}
                    className="inline-flex items-center gap-2 text-burgundy-600 text-sm font-medium hover:text-burgundy-700 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Contact
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="gold" size="md" className="mb-4">
              Core Values
            </Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-navy-700 mb-4">
              What Guides Us
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: "Biblical Authority",
                description: "Scripture is our foundation",
              },
              {
                icon: Heart,
                title: "Authentic Love",
                description: "Caring for one another",
              },
              {
                icon: Users,
                title: "Community",
                description: "Growing together in faith",
              },
              {
                icon: Church,
                title: "Worship",
                description: "Glorifying God in all things",
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="text-center p-6 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gold-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-gold-600" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-700 mb-2">
                  {value.title}
                </h3>
                <p className="text-navy-400 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


