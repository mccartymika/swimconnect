'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Trophy, TrendingUp, Calendar } from 'lucide-react'
import { formatTime, parseTime } from '@/utils/time-formatting'

// Mock data - in a real app, this would come from your API
const mockTimes = [
  {
    id: '1',
    event: { name: '100 Free', stroke: 'FREESTYLE', distance: 100 },
    timeFormatted: '52.34',
    timeSeconds: 52.34,
    meet: { name: 'State Championships', location: 'Sacramento, CA' },
    date: '2024-01-15',
    course: 'SCY',
    isPersonalBest: true,
    rankingAtTime: 15
  },
  {
    id: '2',
    event: { name: '50 Free', stroke: 'FREESTYLE', distance: 50 },
    timeFormatted: '23.45',
    timeSeconds: 23.45,
    meet: { name: 'Spring Invitational', location: 'Los Angeles, CA' },
    date: '2024-01-14',
    course: 'SCY',
    isPersonalBest: false,
    rankingAtTime: 8
  },
  {
    id: '3',
    event: { name: '200 Free', stroke: 'FREESTYLE', distance: 200 },
    timeFormatted: '1:52.67',
    timeSeconds: 112.67,
    meet: { name: 'Regional Championships', location: 'San Diego, CA' },
    date: '2024-01-13',
    course: 'SCY',
    isPersonalBest: true,
    rankingAtTime: 22
  }
]

const mockEvents = [
  { id: '1', name: '50 Free', stroke: 'FREESTYLE', distance: 50 },
  { id: '2', name: '100 Free', stroke: 'FREESTYLE', distance: 100 },
  { id: '3', name: '200 Free', stroke: 'FREESTYLE', distance: 200 },
  { id: '4', name: '500 Free', stroke: 'FREESTYLE', distance: 500 },
  { id: '5', name: '100 Back', stroke: 'BACKSTROKE', distance: 100 },
  { id: '6', name: '100 Breast', stroke: 'BREASTSTROKE', distance: 100 },
  { id: '7', name: '100 Fly', stroke: 'BUTTERFLY', distance: 100 },
  { id: '8', name: '200 IM', stroke: 'INDIVIDUAL_MEDLEY', distance: 200 },
]

export default function TimesPage() {
  const [times, setTimes] = useState(mockTimes)
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState('')
  const [timeInput, setTimeInput] = useState('')
  const [meetName, setMeetName] = useState('')
  const [meetDate, setMeetDate] = useState('')

  const handleAddTime = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedEvent || !timeInput || !meetName || !meetDate) {
      return
    }

    const event = mockEvents.find(e => e.id === selectedEvent)
    if (!event) return

    const timeSeconds = parseTime(timeInput)
    const newTime = {
      id: Date.now().toString(),
      event,
      timeFormatted: timeInput,
      timeSeconds,
      meet: { name: meetName, location: '' },
      date: meetDate,
      course: 'SCY' as const,
      isPersonalBest: Math.random() > 0.7, // Mock logic
      rankingAtTime: Math.floor(Math.random() * 50) + 1
    }

    setTimes(prev => [newTime, ...prev])
    setShowAddForm(false)
    setSelectedEvent('')
    setTimeInput('')
    setMeetName('')
    setMeetDate('')
  }

  const personalBests = times.filter(time => time.isPersonalBest)
  const totalTimes = times.length
  const averageTime = times.length > 0 
    ? times.reduce((sum, time) => sum + time.timeSeconds, 0) / times.length 
    : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Times</h1>
          <p className="text-gray-600">Track your swimming progress and personal bests</p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Time
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-yellow-100 text-yellow-600">
                <Trophy className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{personalBests.length}</p>
                <p className="text-sm text-gray-600">Personal Bests</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                <Calendar className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{totalTimes}</p>
                <p className="text-sm text-gray-600">Total Times</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-green-100 text-green-600">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{formatTime(averageTime)}</p>
                <p className="text-sm text-gray-600">Average Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Time Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Time</CardTitle>
            <CardDescription>Record a new swim time</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddTime} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="event">Event</Label>
                  <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select event" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockEvents.map(event => (
                        <SelectItem key={event.id} value={event.id}>
                          {event.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    placeholder="e.g., 52.34 or 1:52.34"
                    value={timeInput}
                    onChange={(e) => setTimeInput(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="meet">Meet Name</Label>
                  <Input
                    id="meet"
                    placeholder="Meet name"
                    value={meetName}
                    onChange={(e) => setMeetName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={meetDate}
                    onChange={(e) => setMeetDate(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit">Add Time</Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Times List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Recent Times</h2>
        {times.map((time) => (
          <Card key={time.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">{time.event.name}</p>
                    <p className="text-2xl font-bold text-blue-900">{time.timeFormatted}</p>
                    <p className="text-xs text-gray-500">{time.course}</p>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>{time.meet.name}</p>
                    <p>{time.date}</p>
                    <p>Rank: #{time.rankingAtTime}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {time.isPersonalBest && (
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                      PR
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
