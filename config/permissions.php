<?php

return [
    'groups' => [
        [
            'category' => 'Dashboard',
            'permissions' => [
                ['id' => 'dashboard.view', 'label' => 'View Dashboard'],
            ],
        ],
        [
            'category' => 'Users',
            'permissions' => [
                ['id' => 'users.view', 'label' => 'View Users'],
                ['id' => 'users.create', 'label' => 'Create Users'],
                ['id' => 'users.edit', 'label' => 'Edit Users'],
                ['id' => 'users.delete', 'label' => 'Delete Users'],
                ['id' => 'users.ban', 'label' => 'Ban or Unban Users'],
            ],
        ],
        [
            'category' => 'Roles',
            'permissions' => [
                ['id' => 'roles.view', 'label' => 'View Roles'],
                ['id' => 'roles.create', 'label' => 'Create Roles'],
                ['id' => 'roles.edit', 'label' => 'Edit Roles'],
                ['id' => 'roles.delete', 'label' => 'Delete Roles'],
                ['id' => 'roles.assign', 'label' => 'Assign Roles'],
            ],
        ],
        [
            'category' => 'Sermons',
            'permissions' => [
                ['id' => 'sermons.view', 'label' => 'View Sermons'],
                ['id' => 'sermons.create', 'label' => 'Create Sermons'],
                ['id' => 'sermons.edit', 'label' => 'Edit Sermons'],
                ['id' => 'sermons.delete', 'label' => 'Delete Sermons'],
                ['id' => 'sermons.publish', 'label' => 'Publish Sermons'],
            ],
        ],
        [
            'category' => 'Events',
            'permissions' => [
                ['id' => 'events.view', 'label' => 'View Events'],
                ['id' => 'events.create', 'label' => 'Create Events'],
                ['id' => 'events.edit', 'label' => 'Edit Events'],
                ['id' => 'events.delete', 'label' => 'Delete Events'],
                ['id' => 'events.publish', 'label' => 'Publish Events'],
            ],
        ],
        [
            'category' => 'Ministries',
            'permissions' => [
                ['id' => 'ministries.view', 'label' => 'View Ministries'],
                ['id' => 'ministries.create', 'label' => 'Create Ministries'],
                ['id' => 'ministries.edit', 'label' => 'Edit Ministries'],
                ['id' => 'ministries.delete', 'label' => 'Delete Ministries'],
                ['id' => 'ministries.members', 'label' => 'Manage Members'],
            ],
        ],
        [
            'category' => 'Prayer Requests',
            'permissions' => [
                ['id' => 'prayers.view', 'label' => 'View Prayer Requests'],
                ['id' => 'prayers.create', 'label' => 'Create Prayer Requests'],
                ['id' => 'prayers.edit', 'label' => 'Edit Prayer Requests'],
                ['id' => 'prayers.delete', 'label' => 'Delete Prayer Requests'],
                ['id' => 'prayers.approve', 'label' => 'Approve Prayer Requests'],
            ],
        ],
        [
            'category' => 'Galleries',
            'permissions' => [
                ['id' => 'galleries.view', 'label' => 'View Galleries'],
                ['id' => 'galleries.create', 'label' => 'Create Galleries'],
                ['id' => 'galleries.edit', 'label' => 'Edit Galleries'],
                ['id' => 'galleries.delete', 'label' => 'Delete Galleries'],
                ['id' => 'galleries.upload', 'label' => 'Upload Images'],
            ],
        ],
        [
            'category' => 'Announcements',
            'permissions' => [
                ['id' => 'announcements.view', 'label' => 'View Announcements'],
                ['id' => 'announcements.create', 'label' => 'Create Announcements'],
                ['id' => 'announcements.edit', 'label' => 'Edit Announcements'],
                ['id' => 'announcements.delete', 'label' => 'Delete Announcements'],
                ['id' => 'announcements.publish', 'label' => 'Publish Announcements'],
            ],
        ],
        [
            'category' => 'Contacts',
            'permissions' => [
                ['id' => 'contacts.view', 'label' => 'View Contacts'],
                ['id' => 'contacts.reply', 'label' => 'Reply to Contacts'],
                ['id' => 'contacts.delete', 'label' => 'Delete Contacts'],
                ['id' => 'contacts.export', 'label' => 'Export Contacts'],
            ],
        ],
        [
            'category' => 'Livestreams',
            'permissions' => [
                ['id' => 'livestreams.view', 'label' => 'View Livestreams'],
                ['id' => 'livestreams.create', 'label' => 'Create Livestreams'],
                ['id' => 'livestreams.edit', 'label' => 'Edit Livestreams'],
                ['id' => 'livestreams.delete', 'label' => 'Delete Livestreams'],
                ['id' => 'livestreams.control', 'label' => 'Control Livestreams'],
            ],
        ],
        [
            'category' => 'Bible Verses',
            'permissions' => [
                ['id' => 'bible_verses.view', 'label' => 'View Bible Verses'],
                ['id' => 'bible_verses.create', 'label' => 'Create Bible Verses'],
                ['id' => 'bible_verses.edit', 'label' => 'Edit Bible Verses'],
                ['id' => 'bible_verses.delete', 'label' => 'Delete Bible Verses'],
            ],
        ],
        [
            'category' => 'Settings',
            'permissions' => [
                ['id' => 'settings.view', 'label' => 'View Settings'],
                ['id' => 'settings.edit', 'label' => 'Edit Settings'],
                ['id' => 'settings.backup', 'label' => 'Backup System'],
                ['id' => 'settings.restore', 'label' => 'Restore System'],
            ],
        ],
        [
            'category' => 'Reports',
            'permissions' => [
                ['id' => 'reports.view', 'label' => 'View Reports'],
                ['id' => 'reports.export', 'label' => 'Export Reports'],
                ['id' => 'analytics.view', 'label' => 'View Analytics'],
            ],
        ],
    ],
];
